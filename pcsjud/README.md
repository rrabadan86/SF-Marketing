# PCS Judiciário – Simulador da Remuneração de TIC (PJU)

Página estática servida em **https://paineis.tech/pcsjud/**.
Não precisa de build, banco de dados nem backend: são só `index.html` e `assets/jspdf.umd.min.js`.

## Estrutura

```
pcsjud/
├── index.html               # simulador (HTML + CSS + JS)
├── assets/jspdf.umd.min.js  # jsPDF 2.5.1 local (relatório PDF)
└── deploy/
    ├── pcsjud.caddy         # trecho para o site paineis.tech no Caddy (servidor em uso)
    ├── pcsjud.nginx.conf    # alternativa, caso um dia o Nginx assuma
    └── deploy.sh            # copia arquivos, liga o /pcsjud e recarrega o servidor
```

Na VPS, quem atende as portas 80/443 é o **Caddy**, que faz o `reverse_proxy` para os
painéis da TeaShop. O simulador **não mexe nesses painéis**: os arquivos ficam em
`/var/www/pcsjud` e o `deploy.sh` adiciona uma única linha ao bloco `paineis.tech` do
`/etc/caddy/Caddyfile`:

```
import /etc/caddy/pcsjud.caddy
```

Antes de alterar, ele faz backup (`Caddyfile.bak-pcsjud-<data>`) e roda `caddy validate`.
Se a validação falhar, restaura o backup e não recarrega nada.

## Primeira instalação (VPS)

```bash
git clone --depth 1 -b claude/youthful-edison-1ohrso https://github.com/rrabadan86/SF-Marketing.git /opt/pcsjud-src
sudo bash /opt/pcsjud-src/pcsjud/deploy/deploy.sh
```

## Atualizar

```bash
git -C /opt/pcsjud-src pull && sudo bash /opt/pcsjud-src/pcsjud/deploy/deploy.sh
```

## Desfazer

Remova a linha `import /etc/caddy/pcsjud.caddy` do Caddyfile e rode `sudo systemctl reload caddy`.

## Observação

Os cálculos são os mesmos da versão original (validados nos cenários ATUAL, 2027 e 2028).
