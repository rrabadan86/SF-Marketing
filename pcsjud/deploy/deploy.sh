#!/usr/bin/env bash
# Publica/atualiza o simulador PCS Judiciário em paineis.tech/pcsjud.
# Não altera os painéis da TS: copia os arquivos e adiciona um único "import" no site paineis.tech do Caddy
# (com backup e validação antes de recarregar).
# Rode NA VPS, a partir da raiz do repositório:  sudo bash pcsjud/deploy/deploy.sh
set -euo pipefail

SRC="$(cd "$(dirname "$0")/.." && pwd)"
DEST=/var/www/pcsjud
SNIPPET=/etc/nginx/snippets/pcsjud.conf

# 1. Arquivos do site
mkdir -p "$DEST/assets"
install -m 644 "$SRC/index.html" "$DEST/index.html"
install -m 644 "$SRC/config.js" "$DEST/config.js"
install -m 644 "$SRC/assets/"* "$DEST/assets/"
chown -R www-data:www-data "$DEST" 2>/dev/null || true

# 2. Servidor web: o paineis.tech é servido pelo Caddy (Nginx fica como alternativa)
if systemctl is-active --quiet caddy; then
  CADDYFILE=/etc/caddy/Caddyfile
  SNIPPET=/etc/caddy/pcsjud.caddy
  install -m 644 "$SRC/deploy/pcsjud.caddy" "$SNIPPET"

  if ! grep -Eq "^[[:space:]]*import[[:space:]]+$SNIPPET" "$CADDYFILE"; then
    # Insere o import logo após a abertura do bloco do site paineis.tech
    LINHA=$(grep -nE '^[[:space:]]*(https?://)?paineis\.tech([:,][^{]*)?[[:space:]]*\{[[:space:]]*$' "$CADDYFILE" | head -1 | cut -d: -f1 || true)
    if [ -z "$LINHA" ]; then
      echo ">> Não encontrei o bloco 'paineis.tech {' em $CADDYFILE."
      echo "   Adicione manualmente, dentro do bloco do paineis.tech:   import $SNIPPET"
      exit 1
    fi
    BACKUP="$CADDYFILE.bak-pcsjud-$(date +%Y%m%d%H%M%S)"
    cp -a "$CADDYFILE" "$BACKUP"
    sed -i "${LINHA}a\\	import $SNIPPET" "$CADDYFILE"
    echo ">> import adicionado em $CADDYFILE (linha $((LINHA + 1))). Backup: $BACKUP"
  fi

  if ! caddy validate --config "$CADDYFILE" --adapter caddyfile >/tmp/pcsjud-caddy-validate.log 2>&1; then
    echo ">> Configuração do Caddy inválida. Nada foi recarregado."
    tail -5 /tmp/pcsjud-caddy-validate.log
    if [ -n "${BACKUP:-}" ]; then cp -a "$BACKUP" "$CADDYFILE"; echo ">> Caddyfile restaurado do backup."; fi
    exit 1
  fi
  systemctl reload caddy
  echo ">> Publicado em https://paineis.tech/pcsjud/"
  exit 0
fi

# --- Alternativa: Nginx ---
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
