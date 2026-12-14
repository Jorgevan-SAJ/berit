// lib/playBilling/produtos.js
// Fonte única dos identificadores de cobrança do Berit.
// Qualquer outro arquivo deve importar daqui — nunca repetir as strings soltas.

export const PACOTE_APP = 'com.berit.app';
export const ESCOPO_BILLING = 'https://play.google.com/billing';

// Assinaturas criadas no Play Console
export const ASSINATURAS = {
  essencial: {
    productId: 'plano_essencial',
    nome: 'Berit Essencial',
  },
  plus: {
    productId: 'plano_plus',
    nome: 'Berit Plus',
  },
};

// Planos base de cada assinatura
export const PERIODICIDADES = {
  mensal: { basePlanId: 'mensal', rotulo: 'Mensal', meses: 1 },
  anual: { basePlanId: 'anual', rotulo: 'Anual', meses: 12 },
};

// Oferta de teste gratuito (mesmo ID nas duas assinaturas)
export const OFERTA_TRIAL = 'teste-30-dias';
export const DIAS_TRIAL = 30;

// Preços usados apenas quando a loja não responde (web, desktop, falha de rede).
// No app instalado o preço sempre vem do Play.
export const PRECOS_FALLBACK = {
  plano_essencial: { mensal: 'R$ 39,90', anual: 'R$ 449,99' },
  plano_plus: { mensal: 'R$ 54,90', anual: 'R$ 599,99' },
};

// Limites do plano gratuito
export const LIMITE_BASICO_MEMBROS = 30;

export function productIdDe(assinatura) {
  const item = ASSINATURAS[assinatura];
  if (!item) throw new Error(`Assinatura desconhecida: ${assinatura}`);
  return item.productId;
}

export function basePlanIdDe(periodicidade) {
  const item = PERIODICIDADES[periodicidade];
  if (!item) throw new Error(`Periodicidade desconhecida: ${periodicidade}`);
  return item.basePlanId;
}

export function precoFallback(productId, periodicidade) {
  return PRECOS_FALLBACK[productId]?.[periodicidade] ?? null;
}

export function nomeDaAssinatura(productId) {
  if (productId === ASSINATURAS.essencial.productId) return ASSINATURAS.essencial.nome;
  if (productId === ASSINATURAS.plus.productId) return ASSINATURAS.plus.nome;
  return null;
}

// Todos os SKUs que o app deve consultar na loja de uma vez
export function todosOsProductIds() {
  return Object.values(ASSINATURAS).map((a) => a.productId);
}
