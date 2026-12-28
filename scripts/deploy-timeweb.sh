#!/usr/bin/env bash
set -Eeuo pipefail
sha=${1:?sha required}
[[ $sha =~ ^[0-9a-f]{40}$ ]]
release=/tmp/evobox-release-$sha
app=/var/www/evobox
backup=/root/backups/evobox-deploy-$(date -u +%Y%m%dT%H%M%SZ)-${sha:0:8}
exec 9>/run/lock/wcb-evobox-deploy.lock
flock -n 9 || exit 1
# Failed deploys leave unpacked releases in /tmp. The current upload stays.
for leftover in /tmp/evobox-release-*; do
  [[ -d $leftover ]] || continue
  [[ $leftover == "$release" ]] && continue
  rm -rf -- "$leftover"
done
prune_backups() {
  local keep=$1
  [[ -d /root/backups ]] || return 0
  mapfile -t old_backups < <(find /root/backups -mindepth 1 -maxdepth 1 -type d -name 'evobox-deploy-*' -printf '%T@\t%p\n' | sort -nr | awk -F '\t' -v keep="$keep" 'NR>keep {print $2}')
  for old in "${old_backups[@]:-}"; do
    [[ -n ${old:-} ]] || continue
    rm -rf -- "$old"
  done
}
# Keep the two newest site backups; older copies are only for rollback.
prune_backups 2
echo "Disk after cleanup:"
df -h /
# Require headroom for backup and unpacking before touching running files.
free_kb=$(df -Pk / | awk 'NR==2 {print $4}')
if (( free_kb < 5242880 )); then
  echo "Free space below 5 GiB; keeping one rollback backup."
  prune_backups 1
  echo "Disk after extra cleanup:"
  df -h /
  free_kb=$(df -Pk / | awk 'NR==2 {print $4}')
fi
if (( free_kb < 5242880 )); then
  echo 'Less than 5 GiB free: refusing installation' >&2
  rm -rf -- "$release"
  exit 1
fi
umask 077
mkdir -m 700 "$backup" "$release/new"
cp -a "$app/.next" "$app/node_modules" "$app/public" "$app/data" "$app/package.json" "$app/package-lock.json" "$app/next.config.mjs" "$backup/"
test -s "$backup/.next/BUILD_ID"
tar xzf "$release/evobox-release.tar.gz" -C "$release/new"
test -s "$release/new/.next/BUILD_ID"
test -f "$release/new/node_modules/next/dist/bin/next"
cp -an "$app/.next/static/." "$release/new/.next/static/"
changed=0; swapped_next=0; swapped_modules=0
rollback() {
 status=$?
 trap - ERR
 if (( changed )); then
  if (( swapped_next )); then mv "$app/.next" "$release/failed-next" || true; mv "$release/old-next" "$app/.next" || true; fi
  if (( swapped_modules )); then mv "$app/node_modules" "$release/failed-modules" || true; mv "$release/old-modules" "$app/node_modules" || true; fi
  cp -a "$backup/package.json" "$backup/package-lock.json" "$backup/next.config.mjs" "$app/" || true
  rsync -a "$backup/public/" "$app/public/" || true
  chown -R wcb-sites:wcb-sites "$app/.next" "$app/node_modules" "$app/public" || true
  wcb-pm2 wcb-sites restart evobox || true
 fi
 echo "Deploy failed; verify service. Backup: $backup; release retained: $release" >&2
 exit "$status"
}
trap rollback ERR
changed=1
# Retain untracked files while updating assets included in the release.
rsync -a "$release/new/public/" "$app/public/"
cp -a "$release/new/package.json" "$release/new/package-lock.json" "$release/new/next.config.mjs" "$app/"
mv "$app/node_modules" "$release/old-modules"; swapped_modules=1
mv "$release/new/node_modules" "$app/node_modules"
mv "$app/.next" "$release/old-next"; swapped_next=1
mv "$release/new/.next" "$app/.next"
chown -R wcb-sites:wcb-sites "$app/.next" "$app/node_modules" "$app/public" "$app/package.json" "$app/package-lock.json" "$app/next.config.mjs"
wcb-pm2 wcb-sites restart evobox
for attempt in {1..30}; do
 if curl -fsS -o /dev/null http://127.0.0.1:3002/; then break; fi
 sleep 2
done
curl -fsS -o /dev/null http://127.0.0.1:3002/
printf '%s\n' "$sha" > "$app/RELEASE_SHA"
chown wcb-sites:wcb-sites "$app/RELEASE_SHA"
trap - ERR
rm -rf -- "$release"
echo "Deployed $sha; backup: $backup"
