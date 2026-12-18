# PCS Judiciário – Simulador da Remuneração de TIC (PJU)

Página estática servida em **https://paineis.tech/pcsjud/**.
Não precisa de build, banco de dados nem backend: são só `index.html` e `assets/jspdf.umd.min.js`.

## Estrutura

```
pcsjud/
├── index.html              # simulador (HTML + CSS + JS, sem Tailwind CDN)
├── assets/jspdf.umd.min.js # jsPDF 2.5.1 local (geração do relatório)
└── deploy/
    ├── paineis.tech.conf   # server block do Nginx
    └── deploy.sh           # copia os arquivos e recarrega o Nginx
```

## 1. DNS (uma vez)

No painel do registrador de `paineis.tech`, crie:

| Tipo | Nome  | Valor           |
|------|-------|-----------------|
| A    | `@`   | IP da VPS       |
| A    | `www` | IP da VPS       |

## 2. Nginx e HTTPS na VPS (uma vez)

```bash
sudo apt update && sudo apt install -y nginx certbot python3-certbot-nginx
```

Libere as portas 80/443 (se usar UFW):

```bash
sudo ufw allow 'Nginx Full'
```

## 3. Publicar / atualizar

Na VPS, dentro do repositório:

```bash
git pull && sudo bash pcsjud/deploy/deploy.sh
```

Na primeira execução o script instala a config do Nginx. Em seguida gere o certificado:

```bash
sudo certbot --nginx -d paineis.tech -d www.paineis.tech
```

> Se já existir um `server` para `paineis.tech` (outro painel), não use o arquivo
> `paineis.tech.conf` inteiro: copie apenas os blocos `location /pcsjud...` para o server existente.

## Observação

Os cálculos são os mesmos da versão original (validados nos cenários ATUAL, 2027 e 2028).
