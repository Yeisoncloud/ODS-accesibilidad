-- ================================================================
--  CONSULTAS ÚTILES — Gestión de datos desde pgAdmin 4
-- ================================================================

-- ── Crear un usuario nuevo (contraseña: 1234) ────────────────────
INSERT INTO users (username, password_hash, name, mode, created_by)
VALUES (
    'nuevo_usuario',
    '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
    'Nombre Completo',
    'blind',
    (SELECT id FROM admins WHERE username = 'admin')
);

-- ── Desactivar / Reactivar un usuario ────────────────────────────
UPDATE users SET is_active = FALSE WHERE username = 'nuevo_usuario';
UPDATE users SET is_active = TRUE  WHERE username = 'nuevo_usuario';

-- ── Cambiar el modo de accesibilidad ─────────────────────────────
UPDATE users SET mode = 'deaf' WHERE username = 'maria';

-- ── Ver historial de auditoría ───────────────────────────────────
SELECT
    al.id, al.admin_username, al.action::TEXT, al.target_username, al.details,
    to_char(al.created_at AT TIME ZONE 'America/Bogota','DD/MM/YYYY HH24:MI:SS') AS fecha
FROM audit_log al
ORDER BY al.created_at DESC
LIMIT 50;

-- ── Estadísticas generales ───────────────────────────────────────
SELECT
    (SELECT COUNT(*) FROM admins WHERE is_active)      AS admins_activos,
    (SELECT COUNT(*) FROM users  WHERE is_active)      AS usuarios_activos,
    (SELECT COUNT(*) FROM users  WHERE mode='blind')   AS usuarios_ciegos,
    (SELECT COUNT(*) FROM users  WHERE mode='mute')    AS usuarios_mudos,
    (SELECT COUNT(*) FROM users  WHERE mode='deaf')    AS usuarios_sordos;
