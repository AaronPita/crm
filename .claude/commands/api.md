Scaffold a complete REST API endpoint in Laravel with Sanctum authentication, API Resources, versioned routes, and standardized JSON responses.

## Usage
```
/api $ARGUMENTS
```

`$ARGUMENTS` can be:
- A resource name: `Post`, `Order`, `ProductVariant`
- A resource with options: `Post --auth` (requires Sanctum token), `Post --public` (no auth)
- Default: authenticated endpoint with full CRUD

---

## Steps

### 1. Check Sanctum is installed

```bash
composer show laravel/sanctum 2>/dev/null || echo "NOT INSTALLED"
```

If not installed:
```bash
composer require laravel/sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
php artisan migrate
```

### 2. Read the existing model

Find `app/Models/$MODEL.php` and read:
- `$fillable` fields
- Relationships
- Any existing scopes or methods

If the model doesn't exist, use `@backend` agent to create it first.

### 3. Create the API Resource

```bash
php artisan make:resource $MODELResource
php artisan make:resource $MODELCollection
```

**Resource structure — only expose what the API consumer needs:**

```php
<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PostResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'           => $this->id,
            'title'        => $this->title,
            'slug'         => $this->slug,
            'excerpt'      => $this->excerpt,
            'status'       => $this->status,
            'published_at' => $this->published_at?->toISOString(),
            'created_at'   => $this->created_at->toISOString(),
            'author'       => [
                'id'   => $this->user->id,
                'name' => $this->user->name,
            ],
            // Never expose: password, remember_token, internal flags
        ];
    }
}
```

### 4. Create the API Controller

```bash
php artisan make:controller Api/V1/$MODELController --api --model=$MODEL
```

**Standard controller structure:**

```php
<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\Store$MODELRequest;
use App\Http\Requests\Update$MODELRequest;
use App\Http\Resources\$MODELResource;
use App\Models\$MODEL;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;

class $MODELController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        $items = $MODEL::query()
            ->with(['user:id,name'])          // eager load what the resource needs
            ->latest()
            ->paginate($request->integer('per_page', 15));

        return $MODELResource::collection($items);
    }

    public function store(Store$MODELRequest $request): $MODELResource
    {
        $item = $request->user()->$MODELs()->create($request->validated());

        return new $MODELResource($item->load('user'));
    }

    public function show($MODEL $MODEL): $MODELResource
    {
        return new $MODELResource($MODEL->load('user'));
    }

    public function update(Update$MODELRequest $request, $MODEL $MODEL): $MODELResource
    {
        $this->authorize('update', $MODEL);
        $MODEL->update($request->validated());

        return new $MODELResource($MODEL->fresh('user'));
    }

    public function destroy($MODEL $MODEL): Response
    {
        $this->authorize('delete', $MODEL);
        $MODEL->delete();

        return response()->noContent(); // 204
    }
}
```

### 5. Create Form Requests for API

```bash
php artisan make:request Store$MODELRequest
php artisan make:request Update$MODELRequest
```

**API Form Request — same validation, but return JSON errors:**

```php
<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Http\Exceptions\HttpResponseException;

class Store$MODELRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // authorization handled by middleware or policy
    }

    public function rules(): array
    {
        return [
            'title'  => ['required', 'string', 'max:255'],
            'body'   => ['required', 'string'],
            'status' => ['sometimes', 'in:draft,published'],
        ];
    }

    // Ensure JSON error response (not redirect) for API consumers
    protected function failedValidation(Validator $validator): never
    {
        throw new HttpResponseException(
            response()->json([
                'message' => 'Validation failed.',
                'errors'  => $validator->errors(),
            ], 422)
        );
    }
}
```

### 6. Register routes in `routes/api.php`

```php
<?php

use App\Http\Controllers\Api\V1\PostController;
use Illuminate\Support\Facades\Route;

// Public endpoints (no auth required)
Route::prefix('v1')->group(function () {
    Route::get('posts', [PostController::class, 'index']);
    Route::get('posts/{post}', [PostController::class, 'show']);
});

// Authenticated endpoints (Sanctum token required)
Route::prefix('v1')->middleware('auth:sanctum')->group(function () {
    Route::post('posts', [PostController::class, 'store']);
    Route::put('posts/{post}', [PostController::class, 'update']);
    Route::delete('posts/{post}', [PostController::class, 'destroy']);
});
```

### 7. Standardized JSON response format

All API responses follow this envelope:

```json
// Collection (paginated)
{
    "data": [ {...}, {...} ],
    "links": { "first": "...", "last": "...", "prev": null, "next": "..." },
    "meta": { "current_page": 1, "total": 42, "per_page": 15 }
}

// Single resource
{
    "data": { "id": 1, "title": "...", ... }
}

// Validation error (422)
{
    "message": "Validation failed.",
    "errors": {
        "title": ["The title field is required."]
    }
}

// No content (204) — delete
(empty body)
```

Laravel Resources and ResourceCollections produce this format automatically.

### 8. Generate a Sanctum token (for testing)

```bash
# In tinker
php artisan tinker
$user = \App\Models\User::first();
$token = $user->createToken('dev-token')->plainTextToken;
echo $token;
```

Test with:
```bash
curl -H "Authorization: Bearer {token}" http://localhost/api/v1/posts
```

---

## Output format

```
## API Scaffold: $MODEL

### Files created
- app/Http/Controllers/Api/V1/$MODELController.php ✓
- app/Http/Resources/$MODELResource.php ✓
- app/Http/Resources/$MODELCollection.php ✓
- app/Http/Requests/Store$MODELRequest.php ✓
- app/Http/Requests/Update$MODELRequest.php ✓
- routes/api.php (updated) ✓

### Endpoints
| Method | URL | Auth | Description |
|---|---|---|---|
| GET    | /api/v1/$MODELs        | No  | List (paginated) |
| GET    | /api/v1/$MODELs/{id}   | No  | Show single |
| POST   | /api/v1/$MODELs        | Yes | Create |
| PUT    | /api/v1/$MODELs/{id}   | Yes | Update |
| DELETE | /api/v1/$MODELs/{id}   | Yes | Delete |

### Test token
php artisan tinker → $user->createToken('dev')->plainTextToken
```
