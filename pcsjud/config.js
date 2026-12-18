/*
 * PCS Judiciário – Simulador da Remuneração de TIC (PJU)
 * ======================================================
 * CONFIGURAÇÃO DE VALORES DE REFERÊNCIA
 *
 * Edite aqui os valores que mudam de um ano para outro (teto do INSS, auxílios etc.).
 * Não é preciso mexer no index.html. Depois de editar:
 *   git commit/push  →  na VPS: git -C /opt/pcsjud-src pull && sudo bash /opt/pcsjud-src/pcsjud/deploy/deploy.sh
 *
 * Use ponto como separador decimal (ex.: 1860.51) e não remova as vírgulas entre os itens.
 */
window.PCSJUD_CONFIG = {

  // ---------------------------------------------------------------------------
  // Auxílios (valores mensais)
  // ---------------------------------------------------------------------------
  auxilioAlimentacao: 1860.51,
  auxilioPreEscolar: 1288.47,        // auxílio-creche, por dependente

  // ---------------------------------------------------------------------------
  // Funções comissionadas (FC) e cargos em comissão (CJ) – valor mensal integral
  // ATENÇÃO: são valores-base ANTERIORES ao reajuste de jul/2026; o simulador aplica
  // 8% para o ATUAL (jul/2026), 8% de novo em 2027 e em 2028.
  // Também é a base da substituição (valor ÷ 30 × dias).
  // ---------------------------------------------------------------------------
  funcoes: {
    'FC-1': 1397.69, 'FC-2': 1610.15, 'FC-3': 2232.38, 'FC-4': 2561.74, 'FC-5': 3236.46, 'FC-6': 3911.23,
    'CJ-1': 6729.17, 'CJ-2': 8152.09, 'CJ-3': 10191.75, 'CJ-4': 11841.44
  },

  // ---------------------------------------------------------------------------
  // Previdência (PSS) – tabela progressiva do RGPS
  // O TETO DO INSS é o limite da ÚLTIMA faixa. Ele também é usado no cálculo
  // do Funpresp-Jud (a contribuição incide sobre o que passa do teto).
  // ---------------------------------------------------------------------------
  previdencia: {
    ano: 2026,
    faixas: [
      { ate: 1621.00, aliquota: 0.075 },
      { ate: 2902.84, aliquota: 0.09 },
      { ate: 4354.27, aliquota: 0.12 },
      { ate: 8475.55, aliquota: 0.14 }   // ← teto do INSS
    ]
  },

  // ---------------------------------------------------------------------------
  // Teto constitucional (exibido em "Outras informações")
  // ---------------------------------------------------------------------------
  tetoConstitucional: { ano: 2025, valor: 46366.19 },

  // ---------------------------------------------------------------------------
  // IRPF – tabela mensal
  // Cada faixa: até "ate" → alíquota e parcela a deduzir. A última faixa usa ate: null.
  // ---------------------------------------------------------------------------
  irpf: {
    ano: 2026,
    deducaoPorDependente: 189.59,
    faixas: [
      { ate: 2428.80, aliquota: 0,     deducao: 0 },
      { ate: 2826.65, aliquota: 0.075, deducao: 182.16 },
      { ate: 3751.05, aliquota: 0.15,  deducao: 394.16 },
      { ate: 4664.68, aliquota: 0.225, deducao: 675.49 },
      { ate: null,    aliquota: 0.275, deducao: 908.73 }
    ]
  }
};
