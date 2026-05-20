# Desafío Técnico ReactJS — Frontend

Aplicación web para la gestión de usuarios, desarrollada con React + TypeScript. Consume una API REST.

---

## Tecnologías

| Tecnología | Versión |
|---|---|
| React | 19.2.6 |
| TypeScript | 6.0.3 |
| Vite | 8.0.12 |
| React Router DOM | 7.15.1 |
| Axios | 1.16.1 |
| Tailwind CSS | 3.4.1 |
| Lucide React | 1.16.0 |
| React Calendar | 6.0.1 |
| Vitest | 3.2.3 |
| Testing Library | 16.3.0 |
| Node.js | ≥ 22 |

---

## Funcionalidades

- **Gestión de usuarios** — listado, creación, edición y eliminación (CRUD completo)
- **Validación de RUT chileno** — cálculo automático del dígito verificador
- **Búsqueda en tiempo real** — filtrado por nombre, apellido, correo y RUT
- **Toasts** — sistema de notificaciones propio (sin dependencias externas)
- **Modal** — formulario de creación/edición en overlay
- **Date picker** — selector de fecha de nacimiento con React Calendar

---

## Arquitectura

```
src/
├── components/
│   ├── atoms/          # Button, Input, Label, ErrorMessage, Badge, Avatar, Spinner, Toast
│   ├── molecules/      # FormField, SearchBar, UserAvatar, ConfirmDialog, ToastContainer
│   └── organisms/      # UserForm, UserTable
├── context/            # ToastContext (ToastProvider, useToast)
├── hooks/              # useUsers, useUserForm
├── pages/              # UsersPage
├── router/             # AppRouter
├── services/           # http (axios), userService
├── types/              # user.types, common.types
└── utils/              # validators (calcularDV, isValidRut)
```

Patrón de diseño: **Atomic Design** — átomos → moléculas → organismos → páginas.

Estado local gestionado con `useState` — sin librerías de estado global.

---

## Instalación y desarrollo

```bash
# Instalar dependencias
npm install

# Levantar servidor de desarrollo (con proxy al backend)
npm run dev
```

La app corre en `http://localhost:5173`.

El proxy de Vite redirige `/api/*` → `http://localhost:8080` para evitar CORS en desarrollo.

---

## Variables de entorno

No se requieren variables de entorno. La URL del backend se configura mediante el proxy de Vite en `vite.config.js` → `http://localhost:8080`.

---

## Tests

```bash
npm run test:run       # Ejecutar todos los tests
npm run test           # Modo watch
npm run test:coverage  # Reporte de cobertura
```

Cobertura actual: **~85%** sobre lógica de negocio, hooks, servicios y componentes.

Stack de testing: Vitest + Testing Library + jsdom.

---

## API

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/users` | Listado de usuarios |
| GET | `/api/users/{id}` | Usuario por ID |
| POST | `/api/users` | Crear usuario |
| PUT | `/api/users/{id}` | Editar usuario |
| DELETE | `/api/users/{id}` | Eliminar usuario |

---

## Scripts disponibles

```bash
npm run dev           # Servidor de desarrollo con HMR
npm run build         # Build de producción
npm run preview       # Preview del build local
npm run lint          # ESLint
npm run test          # Tests en modo watch
npm run test:run      # Tests una vez
npm run test:coverage # Coverage report
```
