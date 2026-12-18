#!/usr/bin/env bash
# Publica/atualiza o simulador PCS Judiciário em paineis.tech/pcsjud.
# Não altera a configuração dos painéis da TS: só copia arquivos e o snippet do Nginx.
# Rode NA VPS, a partir da raiz do repositório:  sudo bash pcsjud/deploy/deploy.sh
set -euo pipefail

SRC="$(cd "$(dirname "$0")/.." && pwd)"
DEST=/var/www/pcsjud
SNIPPET=/etc/nginx/snippets/pcsjud.conf

# 1. Arquivos do site
mkdir -p "$DEST/assets"
install -m 644 "$SRC/index.html" "$DEST/index.html"
install -m 644 "$SRC/assets/"* "$DEST/assets/"
chown -R www-data:www-data "$DEST" 2>/dev/null || true

# 2. Snippet do Nginx
mkdir -p /etc/nginx/snippets
install -m 644 "$SRC/deploy/pcsjud.nginx.conf" "$SNIPPET"

# 3. Verifica se o server de paineis.tech já inclui o snippet
if ! grep -Rqs --exclude=pcsjud.conf "^[[:space:]]*include $SNIPPET" /etc/nginx/; then
  echo ""
  echo ">> FALTA 1 PASSO (só na primeira vez):"
  echo "   Adicione a linha abaixo dentro do server de paineis.tech (o que tem 'listen 443'):"
  echo ""
  echo "       include $SNIPPET;"
  echo ""
  echo "   Arquivo(s) onde paineis.tech está configurado:"
  grep -Rls "paineis\.tech" /etc/nginx/ 2>/dev/null | grep -v "snippets/pcsjud" | sed 's/^/     /' || true
  echo ""
  echo "   Depois rode este script de novo."
  exit 1
fi

nginx -t && systemctl reload nginx
echo ">> Publicado em https://paineis.tech/pcsjud/"
