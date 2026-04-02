# New Laravel + React Project

Starts a new Laravel + React (Inertia.js) project from scratch.

Project name: **$ARGUMENTS**

## Step 1 — Gather requirements

Ask the user for the following before doing anything:
1. Main purpose / description of the project
2. Key features to build (list them)
3. Public-facing pages (needed for SEO planning)
4. Whether authentication is needed (it is installed by default via Breeze)
5. Deployment target (VPS, Forge, shared hosting, or unknown)

## Step 2 — Plan with the planner agent

Use the **planner** agent to produce a full task breakdown:
- Database schema
- Backend tasks (models, controllers, routes)
- Frontend tasks (pages, components)
- SEO tasks
- Deploy tasks

## Step 3 — Install Laravel fresh

```bash
cd c:/laragon/www
composer create-project laravel/laravel $ARGUMENTS
cd $ARGUMENTS
composer require laravel/breeze --dev
php artisan breeze:install react --ssr
npm install
npm run build
php artisan migrate
```

## Step 4 — Verify installation

```bash
php artisan --version
node --version
ls resources/js/Pages/
ls bootstrap/ssr/
```

Confirm:
- [ ] Laravel is installed
- [ ] Breeze React SSR is installed
- [ ] `bootstrap/ssr/ssr.jsx` exists
- [ ] Default migrations ran (users, sessions, cache, jobs tables)

## Step 4.5 — Set up Git branching strategy

```bash
cd c:/laragon/www/$ARGUMENTS
git init
git add .
git commit -m "Initial commit — Laravel + Breeze React SSR"
git branch -M main
git checkout -b develop
```

From this point all development happens on `develop`. `main` is production-only.

Confirm:
- [ ] `main` branch exists (production)
- [ ] Currently on `develop` branch (all work goes here)

## Step 4.6 — Install analytics system (always)

Run `/setup-analytics $ARGUMENTS` to install the visits tracking system.

This is part of the standard stack and must be installed in every project:
- Tracker propio (no Google Analytics, no cookies, GDPR-friendly)
- 5 secciones: KPIs, Tendencia, Páginas, Origen de tráfico, Dispositivos
- Disponible en `/admin/analytics` dentro del área autenticada

## Step 5 — Coordinate agents

Based on the planner's task breakdown, work through tasks in this order:
1. **database agent** — create all migrations first
2. **backend agent** — models, controllers, routes
3. **frontend agent** — pages and components
4. **seo agent** — meta tags, sitemap, robots.txt
5. **deployer agent** — when ready to deploy

Do not start frontend work before the backend routes exist.
Do not start SEO work before the pages exist.
