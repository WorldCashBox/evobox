#!/usr/bin/env bash
set -euo pipefail

APP_DIR="/home/evobox"
export NVM_DIR="/root/.nvm"
# shellcheck disable=SC1091
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"

cd "$APP_DIR"

echo "==> Ensure SSH git remote"
git remote set-url origin git@github.com:WorldCashBox/evobox.git

echo "==> Fetch latest main"
export GIT_SSH_COMMAND='ssh -i /root/.ssh/evobox_deploy -o StrictHostKeyChecking=accept-new -o IdentitiesOnly=yes'
git fetch origin main

ARTICLES_DIR="$APP_DIR/data/articles"
BACKUP_DIR="$APP_DIR/backups/articles-$(date +%Y%m%d_%H%M%S)"
if [[ -d "$ARTICLES_DIR" ]]; then
  mkdir -p "$(dirname "$BACKUP_DIR")"
  cp -a "$ARTICLES_DIR" "$BACKUP_DIR"
fi

git reset --hard origin/main

mkdir -p "$ARTICLES_DIR"
if [[ -d "$BACKUP_DIR" ]]; then
  cp -a "$BACKUP_DIR/." "$ARTICLES_DIR/"
fi

# Re-run deploy script if it changed during git pull (bash already loaded the old file).
NEW_SCRIPT_SHA="$(sha256sum scripts/deploy.sh | awk '{print $1}')"
if [ "${DEPLOY_SCRIPT_SHA:-}" != "$NEW_SCRIPT_SHA" ]; then
  echo "==> Deploy script updated, re-running"
  export DEPLOY_SCRIPT_SHA="$NEW_SCRIPT_SHA"
  exec bash scripts/deploy.sh
fi

echo "==> Install dependencies"
npm ci

echo "==> Ensure analytics env for Next.js build"
ENV_FILE=".env.production"
touch "$ENV_FILE"
set_env() {
  local key="$1"
  local val="$2"
  if grep -q "^${key}=" "$ENV_FILE" 2>/dev/null; then
    sed -i "s|^${key}=.*|${key}=${val}|" "$ENV_FILE"
  else
    echo "${key}=${val}" >> "$ENV_FILE"
  fi
}
set_env NEXT_PUBLIC_SITE_URL "https://evoboxvl.ru"
set_env NEXT_PUBLIC_YANDEX_METRIKA_ID "110560113"
set_env YANDEX_WEBMASTER_VERIFICATION "3697b590ffb8ed6b"

echo "==> Build (SKIP_STANDALONE for small VPS)"
SKIP_STANDALONE=1 npm run build

echo "==> Restart PM2"
if pm2 describe evobox >/dev/null 2>&1; then
  pm2 restart ecosystem.config.js --update-env
else
  pm2 start ecosystem.config.js
fi
pm2 save

echo "==> Deploy complete"
