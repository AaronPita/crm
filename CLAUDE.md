# Workspace: Laragon WWW

Este es el directorio raíz de desarrollo local en Laragon (`c:\laragon\www`). Contiene proyectos web Laravel + React.

## Stack obligatorio en todos los proyectos

- **Backend**: Laravel (última versión estable), instalado siempre desde cero con Composer
- **Frontend**: React + Inertia.js + Tailwind CSS + GSAP + Framer Motion
- **Auth**: Laravel Breeze (preset React con SSR — `breeze:install react --ssr`)
- **Analytics**: tracker propio de visitas (stevebauman/location + Recharts) — se instala en TODOS los proyectos via `/setup-analytics`
- **Base de datos**: MySQL vía Laragon (host: `127.0.0.1`, puerto: `3306`)
- **Servidor local**: Laragon (Apache + PHP 8.2+)
- **Node**: v20+, gestor de paquetes `npm`

## Estructura de cada proyecto Laravel

```
[proyecto]/
├── app/
│   ├── Http/
│   │   ├── Controllers/    ← Controladores resource, thin
│   │   ├── Requests/       ← Validación en Form Requests, nunca en controllers
│   │   └── Middleware/
│   ├── Models/             ← $fillable explícito, relaciones en ambos lados
│   └── Providers/
├── database/
│   ├── migrations/         ← Una migración por cambio, nunca editar existentes en prod
│   ├── factories/
│   └── seeders/
├── resources/js/
│   ├── Pages/              ← Componentes Inertia (mapeados 1:1 con rutas Laravel)
│   ├── Components/         ← UI reutilizable
│   ├── Layouts/            ← AuthenticatedLayout, GuestLayout
│   └── hooks/              ← Custom hooks (animaciones, scroll, etc.)
├── routes/
│   └── web.php             ← Route::resource para CRUD, middleware auth
└── tests/
    ├── Feature/            ← Tests HTTP end-to-end
    └── Unit/               ← Tests de lógica pura
```

## Convenciones de código

### PHP / Laravel
- Controladores **thin**: sin lógica de negocio, solo orquestar
- Validación **siempre** en Form Request classes (`app/Http/Requests/`)
- Autorización con **Policies** para modelos con datos de usuario
- Rutas: `Route::resource()` para CRUD, agrupadas con middleware `auth`
- Modelos: `$fillable` explícito, relaciones definidas en ambos lados
- No usar `DB::` si Eloquent puede hacerlo
- Eager loading siempre para evitar N+1: `with('relation')`
- Paginación en todas las listas: `->paginate(15)`

### React / JavaScript
- Componentes funcionales con hooks, nunca clases
- `useForm()` de Inertia para todos los formularios
- `<Link>` / `router.visit()` para navegación, nunca `<a href>`
- Tailwind CSS exclusivamente para estilos
- Animaciones con GSAP (`useGSAP()`) para scroll/timelines y Framer Motion para transiciones React
- Solo animar `transform` y `opacity` (GPU), nunca `width`/`height`/`top`/`left`

### Base de datos
- Claves foráneas: `foreignId('x_id')->constrained()->cascadeOnDelete()`
- Columnas nuevas con `->after('columna')` para mantener orden legible
- Índices en columnas de búsqueda, filtrado y ordenación
- Soft deletes en modelos que deben ser recuperables

## Agentes disponibles

| Agente | Cuándo usarlo |
|---|---|
| `planner` | Siempre primero — lee el proyecto y planifica |
| `database` | Migraciones, factories, seeders, optimización de queries |
| `backend` | Modelos, controladores, rutas, Form Requests, Policies |
| `frontend` | Páginas React, componentes, animaciones GSAP/Framer Motion |
| `seo` | Meta tags, sitemap, JSON-LD, robots.txt (verifica SSR primero) |
| `tester` | Tests PHPUnit/Pest — Feature tests y Unit tests |
| `reviewer` | Code review antes de commitear o abrir PR |
| `accessibility` | Auditoría WCAG 2.1 AA: ARIA, contraste, teclado, formularios |
| `3d-animator` | Animaciones 3D: Three.js, R3F, WebGL/GLSL shaders, hero sections, scroll experiences, product showcases |
| `performance` | Bundle size, N+1 queries, Core Web Vitals, caché |
| `pre-deploy` | Validación pre-deploy: tests, build, APP_DEBUG, secretos, console.logs |
| `deployer` | Preparar producción, CI/CD, VPS, Forge, FTP automatizado |

## Skills disponibles

| Skill | Descripción |
|---|---|
| `/new-project [nombre]` | Instala Laravel + Breeze React SSR desde cero |
| `/plan [feature]` | Planifica una feature leyendo el estado actual |
| `/feature [nombre]` | Crea rama, planifica e implementa |
| `/crud [Modelo]` | CRUD completo: migración + modelo + controller + páginas React |
| `/component [Nombre]` | Crea componente React reutilizable |
| `/test [scope]` | Ejecuta tests y genera los que falten |
| `/review` | Code review del diff antes de commitear |
| `/optimize [proyecto]` | Build frontend + cachés Laravel en un solo comando |
| `/db [consulta]` | Explora MySQL vía MCP: tablas, schema, datos de desarrollo |
| `/setup-analytics [proyecto]` | Instala el sistema de analítica de visitas (tracker propio, sin cookies) |
| `/setup-ftp [proyecto]` | Primera configuración de deploy FTP (instala basic-ftp, genera deploy-ftp.js) |
| `/deploy-ftp [proyecto]` | Deploy FTP automatizado completo (solo desde `main`) |
| `/release [proyecto]` | Merge develop→main + deploy FTP + verificación |
| `/post-deploy [url]` | Verificación post-deploy: HTTP, contenido, seguridad, deploy.php eliminado |

## Estrategia de ramas (Git Flow simplificado)

```
main        ← producción — solo se actualiza via /release
  └─ develop ← integración — todo el trabajo va aquí
       └─ feature/xxx ← features individuales, se crean via /feature
```

| Rama | Propósito | Cómo se actualiza |
|---|---|---|
| `main` | Lo que está en producción | Solo via `/release` (merge desde `develop`) |
| `develop` | Trabajo en curso integrado | Merges de `feature/*` |
| `feature/xxx` | Una feature concreta | Creada via `/feature`, mergeada a `develop` |

### Reglas de ramas
- **Nunca** hacer commits directamente en `main`
- **Nunca** deployar desde `develop` o `feature/*` — solo desde `main`
- Todo desarrollo empieza con `/feature [nombre]` → rama desde `develop`
- Cuando una feature está lista → merge a `develop` (no a `main`)
- Cuando hay que lanzar a producción → `/release [proyecto]`

## Flujo de trabajo estándar

```
/feature nueva-funcionalidad    → crea feature/nueva-funcionalidad desde develop
  ... desarrollo ...
/review                         → code review antes de mergear
git merge → develop             → integrar feature
/release mi-proyecto            → develop → main → FTP deploy → /post-deploy
```

## Reglas generales

- **Nunca** saltarse la fase de planificación en features nuevas
- **Nunca** commitear sin pasar `/review`
- **Nunca** deployar desde una rama distinta a `main`
- **Nunca** editar migraciones existentes en producción — crear nuevas
- **Nunca** poner lógica en controladores — usar Form Requests y Policies
- **Siempre** SSR activado para crawlability SEO
- **Siempre** paginar listas — nunca `->get()` en colecciones sin límite
- **Siempre** eager load relaciones — nunca N+1
