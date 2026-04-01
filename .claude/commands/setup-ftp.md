# Setup FTP Deploy

First-time FTP deploy configuration for a Laravel project.

Project: **$ARGUMENTS**

## Step 1 — Verify project exists

```bash
ls c:/laragon/www/$ARGUMENTS/artisan
ls c:/laragon/www/$ARGUMENTS/package.json
```

Stop if the project doesn't exist.

## Step 2 — Install basic-ftp

```bash
cd c:/laragon/www/$ARGUMENTS
npm install basic-ftp --save-dev
```

## Step 3 — Add .env.deploy to .gitignore

```bash
cd c:/laragon/www/$ARGUMENTS
grep -q "\.env\.deploy$" .gitignore || echo -e "\n# FTP deploy credentials\n.env.deploy" >> .gitignore
```

Verify it was added:
```bash
grep "\.env\.deploy" .gitignore
```

## Step 4 — Create .env.deploy.example

Create `c:/laragon/www/$ARGUMENTS/.env.deploy.example` with this content:
```
# FTP Deploy Configuration
# Copy this file to .env.deploy and fill in your credentials
# NEVER commit .env.deploy to git

FTP_HOST=ftp.tudominio.com
FTP_PORT=21
FTP_USER=tu_usuario_ftp
FTP_PASS=tu_contraseña_ftp
FTP_SECURE=false
FTP_ROOT=/public_html

DEPLOY_URL=https://tudominio.com
DEPLOY_TOKEN=genera_un_token_secreto_largo_aqui
```

## Step 5 — Generate deploy-ftp.js

Create `c:/laragon/www/$ARGUMENTS/deploy-ftp.js` using the template at `.claude/templates/deploy-ftp.js`.

## Step 6 — Prompt user to fill credentials

Tell the user:
1. Copy `.env.deploy.example` to `.env.deploy`
2. Fill in the real FTP credentials (host, user, password, root path)
3. Set `DEPLOY_URL` to the production URL
4. Generate a random `DEPLOY_TOKEN` (e.g. a 32-char random string) — this protects the remote deploy.php script
5. Run `/deploy-ftp $ARGUMENTS` when ready

## Step 7 — Commit setup files

```bash
cd c:/laragon/www/$ARGUMENTS
git add .gitignore .env.deploy.example deploy-ftp.js package.json package-lock.json
git commit -m "Add FTP deploy configuration"
git push
```

Note: `.env.deploy` is gitignored and never committed.
