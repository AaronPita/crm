# Generate CRUD

Generates a complete CRUD (Create, Read, Update, Delete) for a Laravel model with its React pages.

Model name: **$ARGUMENTS**

Use the **database**, **backend**, and **frontend** agents together to produce the full CRUD in one go.

## What gets created

### Database (→ database agent)
- Migration: `create_[table]_table` with standard columns
- Factory with realistic fake data
- Seeder

### Backend (→ backend agent)
- Model with `$fillable`, relationships, and any scopes needed
- Resource controller with all 7 methods: `index`, `create`, `store`, `show`, `edit`, `update`, `destroy`
- Form Requests: `Store$ARGUMENTSRequest` and `Update$ARGUMENTSRequest` with validation rules
- Policy: `$ARGUMENTSPolicy` with `viewAny`, `view`, `create`, `update`, `delete`
- Routes in `routes/web.php` using `Route::resource()`

### Frontend (→ frontend agent)
- `resources/js/Pages/$ARGUMENTS/Index.jsx` — list with pagination, search, delete button
- `resources/js/Pages/$ARGUMENTS/Create.jsx` — create form
- `resources/js/Pages/$ARGUMENTS/Edit.jsx` — edit form (pre-filled)
- `resources/js/Pages/$ARGUMENTS/Show.jsx` — detail view

## Artisan commands to run
```bash
php artisan make:model $ARGUMENTS -mfsr    # model + migration + factory + seeder + resource controller
php artisan make:request Store$ARGUMENTSRequest
php artisan make:request Update$ARGUMENTSRequest
php artisan make:policy $ARGUMENTSPolicy --model=$ARGUMENTS
php artisan migrate
php artisan db:seed --class=$ARGUMENTSSeeder
```

## Before starting

Ask the user:
1. What columns does this model need? (name, type, nullable or required)
2. Does it belong to a user? (adds `user_id` foreign key and scopes by user)
3. Does it need soft deletes?
4. Should the index page be public or require authentication?
