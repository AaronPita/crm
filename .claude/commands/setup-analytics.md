# Setup Analytics

Instala el sistema de analítica de visitas en un proyecto Laravel + React existente.

Project: **$ARGUMENTS**

Este sistema es parte del stack estándar. Se instala automáticamente en `/new-project`.
Úsalo manualmente solo en proyectos ya existentes.

## Step 1 — Verificar proyecto

```bash
ls c:/laragon/www/$ARGUMENTS/artisan
```

## Step 2 — Instalar dependencias

```bash
cd c:/laragon/www/$ARGUMENTS
composer require stevebauman/location
npm install recharts
```

## Step 3 — Copiar archivos desde templates

Copiar cada archivo del template al proyecto:

| Template | Destino en el proyecto |
|---|---|
| `migration.php` | `database/migrations/[timestamp]_create_visits_table.php` |
| `Visit.php` | `app/Models/Visit.php` |
| `TrackVisit.php` | `app/Http/Middleware/TrackVisit.php` |
| `AnalyticsController.php` | `app/Http/Controllers/Admin/AnalyticsController.php` |
| `usePageTracking.js` | `resources/js/hooks/usePageTracking.js` |
| `Pages/Analytics/Index.jsx` | `resources/js/Pages/Admin/Analytics/Index.jsx` |
| `Pages/Analytics/partials/*.jsx` | `resources/js/Pages/Admin/Analytics/partials/` |

## Step 4 — Registrar middleware

En `bootstrap/app.php`, añadir dentro de `withMiddleware`:

```php
$middleware->appendToGroup('web', \App\Http\Middleware\TrackVisit::class);
```

## Step 5 — Añadir rutas

En `routes/web.php`, añadir dentro del grupo auth:

```php
use App\Http\Controllers\Admin\AnalyticsController;

// Admin analytics
Route::get('/admin/analytics', [AnalyticsController::class, 'index'])->name('analytics.index');

// API endpoint for duration + title tracking (no auth needed, visit ID is not guessable)
Route::patch('/api/visits/{visit}', [AnalyticsController::class, 'updateVisit'])->name('visits.update');
```

## Step 6 — Añadir usePageTracking al layout principal

En `resources/js/Layouts/AuthenticatedLayout.jsx`, añadir:

```jsx
import { usePageTracking } from '@/hooks/usePageTracking';

export default function AuthenticatedLayout({ children, header }) {
    usePageTracking(); // ← añadir esta línea al inicio del componente
    // ... resto del layout
}
```

## Step 7 — Ejecutar migración

```bash
cd c:/laragon/www/$ARGUMENTS
php artisan migrate
```

## Step 8 — Añadir enlace al dashboard de admin

Añadir un enlace a `/admin/analytics` en la navegación del layout autenticado.

## Step 9 — Verificar

```bash
cd c:/laragon/www/$ARGUMENTS
php artisan route:list | grep analytics
```

Confirmar que existen:
- [ ] `GET /admin/analytics`
- [ ] `PATCH /api/visits/{visit}`
- [ ] Tabla `visits` en la BD
- [ ] `TrackVisit` middleware registrado
