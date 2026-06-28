# ♿ Sistema de Accesibilidad — Documentación del Proyecto

## Descripción
Aplicación web con TypeScript y React que ofrece tres modos de accesibilidad:
- **Modo Ciego**: Lectura en voz alta al hacer hover sobre elementos
- **Modo Mudo**: Traducción de texto a lenguaje de señas (emojis)
- **Modo Sordo**: Transcripción de voz a texto en tiempo real

---

## Metodología: Scrum

### Product Backlog (Historias de Usuario)

| ID  | Historia | Criterios de Aceptación | Sprint |
|-----|----------|------------------------|--------|
| US-01 | Como admin quiero iniciar sesión | Login con usuario/contraseña, error en credenciales incorrectas | Sprint 1 |
| US-02 | Como admin quiero crear usuarios | Formulario con validación, tipo de accesibilidad requerido | Sprint 2 |
| US-03 | Como admin quiero listar usuarios | Tabla con ID, nombre, modo, fecha | Sprint 2 |
| US-04 | Como admin quiero eliminar usuarios | Botón eliminar por fila | Sprint 2 |
| US-05 | Como usuario ciego quiero escuchar textos | Hover = lectura en voz alta | Sprint 3 |
| US-06 | Como usuario mudo quiero ver señas | Escritura = emojis de señas en tiempo real | Sprint 3 |
| US-07 | Como usuario sordo quiero ver mi voz | Micrófono = texto transcrito | Sprint 3 |
| US-08 | Conectar a base de datos real | Reemplazar servicios en memoria | Sprint 4 (pendiente) |

### Definition of Done
- ✅ Código TypeScript sin errores
- ✅ Tests unitarios e integración escritos y pasando
- ✅ Componentes con atributos de accesibilidad (aria-*, role)
- ✅ Código revisado por el equipo (PR aprobado)
- ✅ Documentación JSDoc en cada módulo

---

## Arquitectura del Proyecto

```
src/
├── types/              # Contratos de datos TypeScript
│   └── index.ts
├── utils/              # Funciones puras reutilizables
│   ├── signLanguage.ts
│   ├── speechSynthesis.ts
│   └── userHelpers.ts
├── services/           # Capa de datos (lista para BD)
│   ├── authService.ts
│   └── userService.ts
├── context/            # Estado global
│   └── AppContext.tsx
├── hooks/              # Lógica de negocio reutilizable
│   ├── useAuth.ts
│   ├── useUsers.ts
│   └── useSpeechRecognition.ts
├── components/         # Componentes UI reutilizables
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── FormField.tsx
│   │   └── Notification.tsx
│   └── layout/
│       └── AppShell.tsx
├── features/           # Módulos por funcionalidad (Scrum features)
│   ├── auth/
│   │   └── LoginPage.tsx
│   ├── admin/
│   │   ├── AdminPage.tsx
│   │   ├── UserTable.tsx
│   │   └── CreateUserForm.tsx
│   └── accessibility/
│       ├── SelectModePage.tsx
│       ├── AccessibilityPage.tsx
│       ├── blind/BlindMode.tsx
│       ├── mute/MuteMode.tsx
│       └── deaf/DeafMode.tsx
└── __tests__/
    ├── unit/
    │   ├── signLanguage.test.ts
    │   └── userHelpers.test.ts
    └── integration/
        ├── authService.test.ts
        └── userService.test.ts
```

---

## Instalación y Ejecución

```bash
# 1. Instalar dependencias
npm install

# 2. Ejecutar en modo desarrollo
npm start

# 3. Ejecutar tests
npm test

# 4. Build de producción
npm run build
```

## Credenciales de Demo
| Usuario | Contraseña | Rol |
|---------|-----------|-----|
| admin | admin123 | Administrador |

---

## Sprint 4 — Conectar Base de Datos

Para conectar a una base de datos real, solo necesitas modificar los servicios:

### `src/services/authService.ts`
```typescript
// Reemplazar la función loginAdmin con:
export async function loginAdmin(credentials: AdminCredentials): Promise<AuthState> {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  return response.json();
}
```

### `src/services/userService.ts`
```typescript
// Reemplazar getUsers con:
export async function getUsers(): Promise<User[]> {
  const response = await fetch('/api/users');
  return response.json();
}

// Reemplazar createUser con:
export async function createUser(payload: CreateUserPayload) {
  const response = await fetch('/api/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return response.json();
}
```

---

## Tecnologías
- **React 18** — UI
- **TypeScript** — Tipado estático
- **Web Speech API** — Síntesis y reconocimiento de voz
- **Jest + Testing Library** — Pruebas

## Compatibilidad
| Funcionalidad | Chrome | Firefox | Edge | Safari |
|--------------|--------|---------|------|--------|
| Texto a voz | ✅ | ✅ | ✅ | ✅ |
| Lenguaje señas | ✅ | ✅ | ✅ | ✅ |
| Voz a texto | ✅ | ❌ | ✅ | ❌ |
