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
  gaacta: 0.15,                      // GAACTA: percentual sobre as verbas remuneratórias (0.15 = 15%)

  // ---------------------------------------------------------------------------
  // Funções comissionadas (FC) e cargos em comissão (CJ) – valor mensal integral
  // CJ: coluna "optante pelo cargo efetivo (65%)" da tabela oficial.
  // Valores VIGENTES (cenário ATUAL). O simulador aplica 8% em 2027 e 8% em 2028.
  // Também é a base da substituição (valor ÷ dias do mês × dias substituídos).
  // Para incluir/remover uma função, basta incluir/remover a linha: as listas da tela acompanham.
  // ---------------------------------------------------------------------------
  funcoes: {
    'FC-1': 1312.57,
    'FC-2': 1526.19,
    'FC-3': 1776.07,
    'FC-4': 2498.33,
    'FC-5': 2875.02,
    'FC-6': 3956.81,
    'CJ-1': 7715.50,
    'CJ-2': 9528.81,
    'CJ-3': 10832.33,
    'CJ-4': 12228.40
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
    descontoSimplificado: 607.20,    // desconto simplificado mensal: usado quando for maior que as deduções legais (ex.: 1/3 de férias)
    // Redução mensal da Lei 15.270/2025, calculada sobre o rendimento tributável (antes das deduções):
    //   até "isentoAte": imposto reduzido em até "maximo"; daí até "ate": constante − fator × rendimento; acima: sem redução
    reducao: { isentoAte: 5000.00, maximo: 312.89, ate: 7350.00, constante: 978.62, fator: 0.133145 },
    faixas: [
      { ate: 2428.80, aliquota: 0,     deducao: 0 },
      { ate: 2826.65, aliquota: 0.075, deducao: 182.16 },
      { ate: 3751.05, aliquota: 0.15,  deducao: 394.16 },
      { ate: 4664.68, aliquota: 0.225, deducao: 675.49 },
      { ate: null,    aliquota: 0.275, deducao: 908.73 }
    ]
  }
};
