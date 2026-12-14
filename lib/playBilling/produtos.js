// lib/playBilling/produtos.js
// Fonte única dos identificadores de cobrança do Berit.
// Qualquer outro arquivo deve importar daqui — nunca repetir as strings soltas.
//
// Estrutura no Play Console: uma assinatura por combinação de plano + período.
// Cada uma tem UM único plano base, porque a Digital Goods API só lê um por produto.

export const PACOTE_APP = 'com.berit.app';
export const ESCOPO_BILLING = 'https://play.google.com/billing';

// As quatro assinaturas ativas no Play Console
export const PRODUTOS = {
  essencial_mensal: {
    productId: 'plano_essencial_mensal',
    basePlanId: 'mensal',
    plano: 'essencial',
    periodo: 'mensal',
    nome: 'Berit Essencial Mensal',
    meses: 1,
  },
  essencial_anual: {
    productId: 'plano_essencial_anual',
    basePlanId: 'anual',
    plano: 'essencial',
    periodo: 'anual',
    nome: 'Berit Essencial Anual',
    meses: 12,
  },
  plus_mensal: {
    productId: 'plano_plus_mensal',
    basePlanId: 'mensal',
    plano: 'plus',
    periodo: 'mensal',
    nome: 'Berit Plus Mensal',
    meses: 1,
  },
  plus_anual: {
    productId: 'plano_plus_anual',
    basePlanId: 'anual',
    plano: 'plus',
    periodo: 'anual',
    nome: 'Berit Plus Anual',
    meses: 12,
  },
};

// Hierarquia dos planos, usada para decidir upgrade e downgrade
export const NIVEL_PLANO = {
  basico: 0,
  essencial: 1,
  plus: 2,
};

// Oferta de teste gratuito — mesmo ID nas quatro assinaturas
export const OFERTA_TRIAL = 'teste-30-dias';
export const DIAS_TRIAL = 30;

// Preços usados apenas quando a loja não responde (web, desktop, falha de rede).
// No app instalado o preço sempre vem do Play.
export const PRECOS_FALLBACK = {
  plano_essencial_mensal: 'R$ 39,90',
  plano_essencial_anual: 'R$ 449,99',
  plano_plus_mensal: 'R$ 54,90',
  plano_plus_anual: 'R$ 599,99',
};

// Preço mensal equivalente, para calcular a diferença na troca de plano
export const VALOR_MENSAL_REFERENCIA = {
  essencial: 39.9,
  plus: 54.9,
};

// Limites do plano gratuito
export const LIMITE_BASICO_MEMBROS = 30;

// Lista de todos os IDs, na ordem em que aparecem na tela de assinatura
export const ORDEM_EXIBICAO = [
  'essencial_mensal',
  'essencial_anual',
  'plus_mensal',
  'plus_anual',
];

export function chavePorProductId(productId) {
  const chave = Object.keys(PRODUTOS).find(
    (k) => PRODUTOS[k].productId === productId,
  );
  return chave ?? null;
}

export function produtoPorChave(chave) {
  const item = PRODUTOS[chave];
  if (!item) throw new Error(`Produto desconhecido: ${chave}`);
  return item;
}

export function productIdDe(chave) {
  return produtoPorChave(chave).productId;
}

export function basePlanIdDe(chave) {
  return produtoPorChave(chave).basePlanId;
}

export function precoFallback(chave) {
  return PRECOS_FALLBACK[produtoPorChave(chave).productId] ?? null;
}

export function todosOsProductIds() {
  return ORDEM_EXIBICAO.map((chave) => PRODUTOS[chave].productId);
}

// Descobre o produto a partir do que a loja devolveu na compra
export function produtoDaCompra(itemId) {
  const chave = chavePorProductId(itemId);
  return chave ? PRODUTOS[chave] : null;
}

// Compara dois planos: retorna 1 se destino é superior, -1 se inferior, 0 se igual
export function compararPlanos(origem, destino) {
  const a = NIVEL_PLANO[origem] ?? 0;
  const b = NIVEL_PLANO[destino] ?? 0;
  if (b > a) return 1;
  if (b < a) return -1;
  return 0;
}

// Dias restantes entre hoje e a data de expiração já paga
export function diasRestantes(dataExpiracao, agora = new Date()) {
  if (!dataExpiracao) return 0;
  const fim = new Date(dataExpiracao).getTime();
  const agoraMs = new Date(agora).getTime();
  const diff = fim - agoraMs;
  if (diff <= 0) return 0;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

// Nova data de expiração ao trocar de plano, somando o tempo já pago
export function somarDias(dataBase, dias) {
  const inicio = dataBase ? new Date(dataBase) : new Date();
  const resultado = new Date(inicio.getTime());
  resultado.setDate(resultado.getDate() + dias);
  return resultado.toISOString();
}
