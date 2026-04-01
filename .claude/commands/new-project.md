# New Laravel + React Project

Use the **planner** agent to kick off a new Laravel + React (Inertia.js) project.

Ask the user for:
1. Project name
2. Main purpose / description
3. Key features to build
4. Visibility (public site, private app, or both)
5. Deployment target (if known)

Then:
1. Run the planner agent to produce the full task breakdown.
2. Install the project fresh:
```bash
composer create-project laravel/laravel $ARGUMENTS
cd $ARGUMENTS
composer require laravel/breeze --dev
php artisan breeze:install react --ssr
npm install && npm run build
php artisan migrate
```
3. Coordinate backend, frontend, seo, and deployer agents based on the plan.
