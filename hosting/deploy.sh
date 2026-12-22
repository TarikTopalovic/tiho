#!/bin/bash
# Puts the server, the cover and the team's panel on Cloudflare: hosting/deploy.sh [server] [panel] [site]   (nothing: all three)
# Needs CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID. BRANCH=proba puts the cover on a trial address, not the live one.
set -euo pipefail
cd "$(dirname "$0")/.."
w() { WRANGLER_SEND_METRICS=false npx -y wrangler@4 "$@"; }
for what in ${@:-server panel site}; do
  case $what in
    server) (cd hosting/server && w deploy) ;;
    panel)
      npm run build:admin
      rm -rf dist-panel && mkdir dist-panel
      cp -r dist-admin dist-panel/admin && cp hosting/panel/public/* dist-panel/
      (cd hosting/panel && w pages deploy --branch main --commit-dirty=true) ;;
    site)
      npm run build
      (cd hosting/site && w pages deploy --branch "${BRANCH:-main}" --commit-dirty=true) ;;
    *) echo "server, panel or site, not $what" >&2; exit 2 ;;
  esac
done
