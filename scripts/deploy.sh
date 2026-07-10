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
git reset --hard origin/main

echo "==> Install dependencies"
npm ci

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
