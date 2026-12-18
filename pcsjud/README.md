# PCS Judiciário – Simulador da Remuneração de TIC (PJU)

Página estática servida em **https://paineis.tech/pcsjud/**.
Não precisa de build, banco de dados nem backend: são só `index.html` e `assets/jspdf.umd.min.js`.

## Estrutura

```
pcsjud/
├── index.html               # simulador (HTML + CSS + JS)
├── assets/jspdf.umd.min.js  # jsPDF 2.5.1 local (relatório PDF)
└── deploy/
    ├── pcsjud.nginx.conf    # trecho (location) para o server existente de paineis.tech
    └── deploy.sh            # copia arquivos + trecho e recarrega o Nginx
```

O paineis.tech já hospeda os painéis da TS. O simulador **não cria outro server**:
os arquivos vão para `/var/www/pcsjud` (fora da pasta dos painéis) e o Nginx ganha só
o trecho `/etc/nginx/snippets/pcsjud.conf`, incluído no server que já existe.

## Publicar na VPS

1. Vá até a pasta do repositório na VPS (onde está o `docker-compose.yml` do creative-agent)
   e baixe o branch:

```bash
cd /caminho/do/SF-Marketing
git fetch origin claude/youthful-edison-1ohrso && git checkout claude/youthful-edison-1ohrso
```

2. Rode o script:

```bash
sudo bash pcsjud/deploy/deploy.sh
```

3. **Só na primeira vez:** o script avisa que falta o `include` e mostra o arquivo do Nginx
   onde o paineis.tech está configurado. Dentro do bloco `server` com `listen 443`, adicione:

```nginx
include /etc/nginx/snippets/pcsjud.conf;
```

   e rode o script de novo. Ele testa (`nginx -t`) antes de recarregar.

## Atualizar

```bash
git pull && sudo bash pcsjud/deploy/deploy.sh
```

## Observação

Os cálculos são os mesmos da versão original (validados nos cenários ATUAL, 2027 e 2028).
