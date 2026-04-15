Generate a complete database factory and seeder for a Laravel model, with realistic Faker data, relationships, and named states.

## Usage
```
/seed $ARGUMENTS
```

`$ARGUMENTS` can be:
- A model name: `Post`, `Order`, `UserProfile`
- A model with count: `Post 50`
- A model with relationships: `Post --with=user,category`

---

## Steps

### 1. Read the model

Find the model file at `app/Models/$MODEL.php` and read:
- All `$fillable` fields and their types
- All relationships (`hasMany`, `belongsTo`, `belongsToMany`, etc.)
- Any casts defined (`$casts`)

Also read the migration for this model to understand column types, nullable fields, and defaults.

### 2. Generate the Factory

Create or update `database/factories/$MODELFactory.php`:

```bash
php artisan make:factory $MODELFactory --model=$MODEL
```

**Factory rules:**
- Match every `$fillable` field with a realistic Faker value
- Use the correct Faker method for each field type:

| Field name pattern | Faker method |
|---|---|
| `name` | `fake()->name()` |
| `first_name` | `fake()->firstName()` |
| `last_name` | `fake()->lastName()` |
| `email` | `fake()->unique()->safeEmail()` |
| `phone` | `fake()->phoneNumber()` |
| `title` | `fake()->sentence(4)` |
| `body`, `content`, `description` | `fake()->paragraphs(3, true)` |
| `excerpt`, `summary` | `fake()->paragraph()` |
| `slug` | `fake()->unique()->slug()` |
| `url`, `website` | `fake()->url()` |
| `price`, `amount` | `fake()->randomFloat(2, 5, 500)` |
| `quantity`, `stock` | `fake()->numberBetween(0, 1000)` |
| `is_*`, `has_*`, `active` | `fake()->boolean()` |
| `status` | `fake()->randomElement(['active', 'inactive', 'pending'])` — adapt to enum values |
| `published_at`, `*_at` nullable | `fake()->optional()->dateTimeBetween('-1 year', 'now')` |
| `*_id` (foreign key) | `ModelName::factory()` — use related factory |
| `image`, `photo`, `avatar` | `fake()->imageUrl(640, 480)` |
| `address` | `fake()->address()` |
| `city` | `fake()->city()` |
| `country` | `fake()->country()` |
| `zip`, `postal_code` | `fake()->postcode()` |
| `latitude` | `fake()->latitude()` |
| `longitude` | `fake()->longitude()` |
| `color` | `fake()->hexColor()` |
| `uuid` | `fake()->uuid()` |

**Named states** — always add at minimum:

```php
// Example for a Post model
public function definition(): array
{
    return [
        'user_id'      => User::factory(),
        'title'        => fake()->sentence(4),
        'slug'         => fake()->unique()->slug(),
        'body'         => fake()->paragraphs(4, true),
        'excerpt'      => fake()->paragraph(),
        'status'       => fake()->randomElement(['draft', 'published', 'archived']),
        'published_at' => fake()->optional(0.7)->dateTimeBetween('-1 year', 'now'),
    ];
}

// States
public function published(): static
{
    return $this->state(fn (array $attributes) => [
        'status'       => 'published',
        'published_at' => fake()->dateTimeBetween('-6 months', 'now'),
    ]);
}

public function draft(): static
{
    return $this->state(fn (array $attributes) => [
        'status'       => 'draft',
        'published_at' => null,
    ]);
}

public function withoutUser(): static
{
    return $this->state(fn (array $attributes) => [
        'user_id' => null, // only if nullable
    ]);
}
```

### 3. Generate the Seeder

Create `database/seeders/$MODELSeeder.php`:

```bash
php artisan make:seeder $MODELSeeder
```

**Seeder structure:**

```php
<?php

namespace Database\Seeders;

use App\Models\Post;
use App\Models\User;
use Illuminate\Database\Seeder;

class PostSeeder extends Seeder
{
    public function run(): void
    {
        // 10 published posts per user
        User::all()->each(function (User $user) {
            Post::factory()
                ->count(10)
                ->published()
                ->for($user)
                ->create();
        });

        // 5 drafts (no specific user — random)
        Post::factory()->count(5)->draft()->create();
    }
}
```

### 4. Register in DatabaseSeeder

Add the new seeder to `database/seeders/DatabaseSeeder.php` if not already there:

```php
public function run(): void
{
    $this->call([
        UserSeeder::class,
        $MODELSeeder::class, // add after its dependencies
    ]);
}
```

### 5. Verify

```bash
php artisan migrate:fresh --seed
```

Check that:
- No Faker errors (wrong method names, incorrect type)
- No foreign key constraint errors (seed in dependency order)
- Data looks realistic in the database

---

## Output format

```
## Seed: $MODEL

### Files created/updated
- database/factories/$MODELFactory.php ✓
- database/seeders/$MODELSeeder.php ✓
- database/seeders/DatabaseSeeder.php (updated) ✓

### Factory fields
| Field | Faker method | Notes |
|---|---|---|
| title | fake()->sentence(4) | |
| ...   | ...                 | |

### States available
- ->published()
- ->draft()

### Run
php artisan migrate:fresh --seed
```
