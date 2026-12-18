#!/usr/bin/env bash
# Publica/atualiza o simulador na VPS. Rode NA VPS, a partir da raiz do repositório:
#   sudo bash pcsjud/deploy/deploy.sh
set -euo pipefail

DEST=/var/www/paineis.tech/pcsjud
SRC="$(cd "$(dirname "$0")/.." && pwd)"

mkdir -p "$DEST/assets"
install -m 644 "$SRC/index.html" "$DEST/index.html"
install -m 644 "$SRC/assets/"* "$DEST/assets/"
chown -R www-data:www-data /var/www/paineis.tech 2>/dev/null || true

if [ ! -e /etc/nginx/sites-enabled/paineis.tech ]; then
  install -m 644 "$SRC/deploy/paineis.tech.conf" /etc/nginx/sites-available/paineis.tech
  ln -s /etc/nginx/sites-available/paineis.tech /etc/nginx/sites-enabled/paineis.tech
  echo ">> Config do Nginx instalada. Gere o HTTPS com:"
  echo "   sudo certbot --nginx -d paineis.tech -d www.paineis.tech"
fi

nginx -t && systemctl reload nginx
echo ">> Publicado em https://paineis.tech/pcsjud/"
