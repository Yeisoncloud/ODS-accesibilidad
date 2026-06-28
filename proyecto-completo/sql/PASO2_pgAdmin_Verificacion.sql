-- ================================================================
--  PASO 2 — CONSULTAS DE VERIFICACIÓN
--  Ejecutar en pgAdmin 4 → Query Tool
-- ================================================================

-- ── Ver todas las tablas creadas ─────────────────────────────────
SELECT table_name AS tabla
FROM information_schema.tables
WHERE table_schema = 'public' AND table_type = 'BASE TABLE'
ORDER BY table_name;

-- ── Ver usuarios con modo legible ────────────────────────────────
SELECT
    id, username, name,
    CASE mode
        WHEN 'blind' THEN '👁️  Ciego  - Lectura por voz'
        WHEN 'mute'  THEN '🤟 Mudo   - Lenguaje de señas'
        WHEN 'deaf'  THEN '👂 Sordo  - Voz a texto'
        ELSE               '—  Sin asignar'
    END AS modo_accesibilidad,
    is_active AS activo,
    created_at
FROM users
ORDER BY id;

-- ── Ver administradores ──────────────────────────────────────────
SELECT id, username, full_name, email, is_active, created_at
FROM admins;

-- ── IMPORTANTE: Verificar que existe el admin con username "admin" ──
-- Si esta consulta devuelve 0 filas, el login NUNCA funcionará
SELECT id, username, is_active, length(password_hash) AS largo_hash
FROM admins
WHERE username = 'admin';
-- largo_hash debe ser exactamente 60

-- ── Resumen por modo de accesibilidad ────────────────────────────
SELECT * FROM vw_users_by_mode;
