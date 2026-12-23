# PCS Judiciário – Simulador da Remuneração de TIC (PJU)

Página estática servida em **https://paineis.tech/pcsjud/**.
Não precisa de build, banco de dados nem backend: são só `index.html` e `assets/jspdf.umd.min.js`.

## Estrutura

```
pcsjud/
├── index.html               # simulador (HTML + CSS + JS)
├── config.js                # VALORES DE REFERÊNCIA (teto INSS, auxílios, IRPF...) ← editar aqui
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

## Reajustar valores (teto do INSS, auxílios, tabelas)

Edite só o `pcsjud/config.js`:

| Campo | O que é |
|---|---|
| `auxilioAlimentacao` | Auxílio-alimentação mensal |
| `auxilioPreEscolar` | Auxílio pré-escolar (creche) por dependente |
| `gaacta` | Percentual da GAACTA (0.15 = 15%) |
| `previdencia.faixas` | Faixas do PSS; o `ate` da **última faixa é o teto do INSS** (também usado no Funpresp) |
| `funcoes` | Valores vigentes das FC/CJ (o simulador reajusta 8% em 2027 e 2028) – também usados na substituição |
| `tetoConstitucional` | Teto constitucional exibido em "Outras informações" |
| `irpf` | Tabela mensal do IRPF, dedução por dependente, desconto simplificado mensal e redução da Lei 15.270/2025 |

Depois publique (passo "Atualizar"). O `config.js` é servido sem cache, então a mudança aparece na hora.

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
