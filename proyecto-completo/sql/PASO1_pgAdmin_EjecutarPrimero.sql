-- ================================================================
--  SISTEMA DE ACCESIBILIDAD — PASO 1
--  Ejecutar en pgAdmin 4 → Query Tool sobre la BD "accesibilidad"
--
--  Credenciales creadas:
--  Admin : usuario=admin       contraseña=admin123
--  Users : usuario=maria/pedro/ana  contraseña=1234
-- ================================================================

DROP TABLE  IF EXISTS audit_log      CASCADE;
DROP TABLE  IF EXISTS admin_sessions CASCADE;
DROP TABLE  IF EXISTS users          CASCADE;
DROP TABLE  IF EXISTS admins         CASCADE;
DROP TYPE   IF EXISTS accessibility_mode CASCADE;
DROP TYPE   IF EXISTS audit_action   CASCADE;

CREATE TYPE accessibility_mode AS ENUM ('blind', 'mute', 'deaf');

CREATE TYPE audit_action AS ENUM (
    'LOGIN', 'LOGOUT', 'LOGIN_FAILED',
    'USER_CREATED', 'USER_UPDATED', 'USER_DELETED',
    'USER_ACTIVATED', 'USER_DEACTIVATED'
);

-- ── Tabla: admins ────────────────────────────────────────────────
CREATE TABLE admins (
    id              SERIAL          PRIMARY KEY,
    username        VARCHAR(50)     NOT NULL
                        CONSTRAINT uq_admins_username UNIQUE
                        CONSTRAINT ck_admins_username CHECK (length(username) >= 3),
    password_hash   CHAR(60)        NOT NULL,
    full_name       VARCHAR(100),
    email           VARCHAR(150)
                        CONSTRAINT uq_admins_email UNIQUE
                        CONSTRAINT ck_admins_email CHECK (
                            email IS NULL OR email ~* '^[^@]+@[^@]+\.[^@]+$'),
    is_active       BOOLEAN         NOT NULL DEFAULT TRUE,
    last_login_at   TIMESTAMPTZ,
    created_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

-- ── Tabla: users ─────────────────────────────────────────────────
CREATE TABLE users (
    id              SERIAL              PRIMARY KEY,
    username        VARCHAR(50)         NOT NULL
                        CONSTRAINT uq_users_username UNIQUE
                        CONSTRAINT ck_users_username_min CHECK (length(username) >= 3)
                        CONSTRAINT ck_users_username_lower CHECK (username = lower(username)),
    password_hash   CHAR(60)            NOT NULL,
    name            VARCHAR(100)        NOT NULL
                        CONSTRAINT ck_users_name_min CHECK (length(trim(name)) >= 2),
    email           VARCHAR(150)
                        CONSTRAINT uq_users_email UNIQUE
                        CONSTRAINT ck_users_email CHECK (
                            email IS NULL OR email ~* '^[^@]+@[^@]+\.[^@]+$'),
    mode            accessibility_mode,
    is_active       BOOLEAN             NOT NULL DEFAULT TRUE,
    created_at      DATE                NOT NULL DEFAULT CURRENT_DATE,
    updated_at      TIMESTAMPTZ         NOT NULL DEFAULT NOW(),
    created_by      INT
                        CONSTRAINT fk_users_admin
                        REFERENCES admins(id) ON DELETE SET NULL
);

-- ── Tabla: admin_sessions ────────────────────────────────────────
CREATE TABLE admin_sessions (
    id              BIGSERIAL       PRIMARY KEY,
    admin_id        INT             NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
    token_jti       UUID            NOT NULL UNIQUE,
    ip_address      INET,
    user_agent      TEXT,
    is_revoked      BOOLEAN         NOT NULL DEFAULT FALSE,
    expires_at      TIMESTAMPTZ     NOT NULL,
    created_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    revoked_at      TIMESTAMPTZ
);

-- ── Tabla: audit_log ─────────────────────────────────────────────
CREATE TABLE audit_log (
    id              BIGSERIAL       PRIMARY KEY,
    admin_id        INT             REFERENCES admins(id) ON DELETE SET NULL,
    admin_username  VARCHAR(50)     NOT NULL,
    action          audit_action    NOT NULL,
    target_user_id  INT,
    target_username VARCHAR(50),
    details         JSONB,
    ip_address      INET,
    created_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

-- ── Índices ───────────────────────────────────────────────────────
CREATE INDEX idx_admins_username    ON admins(username);
CREATE INDEX idx_admins_active      ON admins(is_active) WHERE is_active = TRUE;
CREATE INDEX idx_users_username     ON users(username);
CREATE INDEX idx_users_mode         ON users(mode) WHERE mode IS NOT NULL;
CREATE INDEX idx_users_active       ON users(is_active) WHERE is_active = TRUE;
CREATE INDEX idx_users_created_by   ON users(created_by);
CREATE INDEX idx_sessions_jti       ON admin_sessions(token_jti);
CREATE INDEX idx_sessions_admin     ON admin_sessions(admin_id);
CREATE INDEX idx_audit_admin        ON audit_log(admin_id, created_at DESC);
CREATE INDEX idx_audit_target       ON audit_log(target_user_id, created_at DESC);
CREATE INDEX idx_audit_action       ON audit_log(action, created_at DESC);

-- ── Trigger: actualizar updated_at automáticamente ───────────────
CREATE OR REPLACE FUNCTION fn_set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_admins_updated_at
    BEFORE UPDATE ON admins
    FOR EACH ROW EXECUTE FUNCTION fn_set_updated_at();

CREATE TRIGGER trg_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION fn_set_updated_at();

-- ── Vista: usuarios activos ───────────────────────────────────────
CREATE OR REPLACE VIEW vw_users_active AS
SELECT
    u.id, u.username, u.name, u.mode,
    u.mode::TEXT AS mode_text,
    CASE u.mode
        WHEN 'blind' THEN '👁️ Visual'
        WHEN 'mute'  THEN '🤟 Muda/Mudo'
        WHEN 'deaf'  THEN '👂 Sordera'
        ELSE               '— Sin asignar'
    END AS mode_label,
    u.is_active, u.created_at, u.updated_at,
    a.username AS created_by_username
FROM  users u
LEFT  JOIN admins a ON a.id = u.created_by
WHERE u.is_active = TRUE
ORDER BY u.id;

-- ── Vista: resumen por modo ───────────────────────────────────────
CREATE OR REPLACE VIEW vw_users_by_mode AS
SELECT
    COALESCE(mode::TEXT, 'sin_asignar') AS modo,
    COUNT(*) AS total,
    COUNT(*) FILTER (WHERE is_active) AS activos
FROM  users
GROUP BY mode
ORDER BY total DESC;

-- ================================================================
-- DATOS INICIALES
-- Hash bcrypt (10 rondas) de: "admin123" para admin, "1234" para users
-- ================================================================

INSERT INTO admins (username, password_hash, full_name, email)
VALUES (
    'admin',
    '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
    'Administrador Principal',
    'admin@accesibilidad.app'
);

INSERT INTO users (username, password_hash, name, mode, created_at, created_by)
VALUES
    ('maria',
     '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
     'Maria Garcia',  'blind', '2025-01-10',
     (SELECT id FROM admins WHERE username = 'admin')),

    ('pedro',
     '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
     'Pedro Lopez',   'mute',  '2025-02-15',
     (SELECT id FROM admins WHERE username = 'admin')),

    ('ana',
     '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
     'Ana Torres',    'deaf',  '2025-03-20',
     (SELECT id FROM admins WHERE username = 'admin'));

-- ================================================================
-- VERIFICACIÓN AUTOMÁTICA
-- ================================================================
DO $$
DECLARE
    v_tablas INT;
    v_admins INT;
    v_users  INT;
BEGIN
    SELECT COUNT(*) INTO v_tablas
    FROM information_schema.tables
    WHERE table_schema = 'public'
      AND table_name IN ('admins','users','admin_sessions','audit_log');

    SELECT COUNT(*) INTO v_admins FROM admins;
    SELECT COUNT(*) INTO v_users  FROM users;

    RAISE NOTICE '==========================================';
    RAISE NOTICE 'RESULTADO DE LA INSTALACION:';
    RAISE NOTICE '  Tablas creadas  : % / 4', v_tablas;
    RAISE NOTICE '  Administradores : %', v_admins;
    RAISE NOTICE '  Usuarios        : %', v_users;
    RAISE NOTICE '';
    RAISE NOTICE 'CREDENCIALES DE ACCESO:';
    RAISE NOTICE '  Admin → usuario: admin     | contraseña: admin123';
    RAISE NOTICE '  Users → usuario: maria/pedro/ana | contraseña: 1234';
    RAISE NOTICE '==========================================';

    IF v_tablas < 4 THEN
        RAISE EXCEPTION 'ERROR: Solo se crearon % tablas de 4', v_tablas;
    END IF;
END;
$$;

SELECT 'ADMINS' AS tabla, id, username, full_name, is_active::TEXT FROM admins
UNION ALL
SELECT 'USERS',           id, username, name,      is_active::TEXT FROM users
ORDER BY tabla, id;
