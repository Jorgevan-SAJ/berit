// app/api/assinatura/validar/route.js
// Recebe o token da compra vindo do app, confirma no Google se a assinatura
// é legítima, confirma a compra (acknowledge) e devolve o plano real.
//
// Sem esta rota, qualquer pessoa poderia simular uma compra no cliente.
// A confirmação com o Google é o único ponto de verdade.

import crypto from 'node:crypto';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const PACOTE_APP = 'com.berit.app';
const ESCOPO_BILLING = 'https://www.googleapis.com/auth/androidpublisher';

// Produtos válidos — precisa espelhar lib/playBilling/produtos.js
const PRODUTOS = {
  plano_essencial_mensal: { plano: 'essencial', periodo: 'mensal' },
  plano_essencial_anual: { plano: 'essencial', periodo: 'anual' },
  plano_plus_mensal: { plano: 'plus', periodo: 'mensal' },
  plano_plus_anual: { plano: 'plus', periodo: 'anual' },
};

// Estados devolvidos pelo Google traduzidos para o que o app entende
const ESTADOS = {
  SUBSCRIPTION_STATE_ACTIVE: 'ativa',
  SUBSCRIPTION_STATE_IN_GRACE_PERIOD: 'carencia',
  SUBSCRIPTION_STATE_ON_HOLD: 'suspensa',
  SUBSCRIPTION_STATE_PAUSED: 'pausada',
  SUBSCRIPTION_STATE_CANCELED: 'cancelada',
  SUBSCRIPTION_STATE_EXPIRED: 'expirada',
  SUBSCRIPTION_STATE_PENDING: 'pendente',
};

function base64url(entrada) {
  return Buffer.from(entrada)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

function responder(corpo, status = 200) {
  return new Response(JSON.stringify(corpo), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

// Gera o token de acesso do Google usando a conta de serviço,
// sem bibliotecas externas — só o crypto nativo do Node.
async function obterTokenGoogle() {
  const email = process.env.GOOGLE_SA_EMAIL;
  const chaveBruta = process.env.GOOGLE_SA_KEY;

  if (!email || !chaveBruta) {
    throw new Error('credenciais-ausentes');
  }

  const chave = chaveBruta.replace(/\\n/g, '\n');
  const agora = Math.floor(Date.now() / 1000);

  const cabecalho = base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const corpo = base64url(
    JSON.stringify({
      iss: email,
      scope: ESCOPO_BILLING,
      aud: 'https://oauth2.googleapis.com/token',
      iat: agora,
      exp: agora + 3600,
    }),
  );

  const semAssinatura = `${cabecalho}.${corpo}`;
  const assinatura = crypto.createSign('RSA-SHA256').update(semAssinatura).sign(chave);
  const jwt = `${semAssinatura}.${base64url(assinatura)}`;

  const resposta = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt,
    }),
  });

  if (!resposta.ok) {
    const detalhe = await resposta.text();
    console.error('[validar] Falha ao autenticar no Google:', detalhe);
    throw new Error('autenticacao-google');
  }

  const dados = await resposta.json();
  return dados.access_token;
}

// Lê a assinatura no Google
async function consultarAssinatura(token, accessToken) {
  const url =
    `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/` +
    `${PACOTE_APP}/purchases/subscriptionsv2/tokens/${encodeURIComponent(token)}`;

  const resposta = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (resposta.status === 404 || resposta.status === 400) return null;
  if (!resposta.ok) {
    const detalhe = await resposta.text();
    console.error('[validar] Erro ao consultar assinatura:', detalhe);
    throw new Error('consulta-falhou');
  }

  return resposta.json();
}

// Confirma a compra. Sem isso o Google estorna automaticamente em 3 dias.
async function confirmarCompra(productId, token, accessToken) {
  const url =
    `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/` +
    `${PACOTE_APP}/purchases/subscriptions/${productId}/tokens/` +
    `${encodeURIComponent(token)}:acknowledge`;

  const resposta = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: '{}',
  });

  if (!resposta.ok) {
    const detalhe = await resposta.text();
    console.warn('[validar] Não foi possível confirmar a compra:', detalhe);
    return false;
  }
  return true;
}
// GET de diagnóstico — só para verificação no navegador.
// Não valida compra nenhuma: apenas informa se a rota está publicada
// e se as credenciais do Google foram cadastradas.
export async function GET() {
  const temEmail = Boolean(process.env.GOOGLE_SA_EMAIL);
  const temChave = Boolean(process.env.GOOGLE_SA_KEY);

  return responder({
    ok: true,
    rota: 'validar',
    metodoDeValidacao: 'POST',
    credenciais: temEmail && temChave ? 'configuradas' : 'ausentes',
    detalhe: {
      GOOGLE_SA_EMAIL: temEmail ? 'presente' : 'faltando',
      GOOGLE_SA_KEY: temChave ? 'presente' : 'faltando',
    },
  });
}
export async function POST(request) {
  let corpo;
  try {
    corpo = await request.json();
  } catch {
    return responder({ ok: false, erro: 'corpo-invalido' }, 400);
  }

  const token = corpo?.purchaseToken;
  const productIdRecebido = String(corpo?.productId || '').split(':')[0];

  if (!token) {
    return responder({ ok: false, erro: 'token-ausente' }, 400);
  }

  if (!PRODUTOS[productIdRecebido]) {
    return responder({ ok: false, erro: 'produto-desconhecido' }, 400);
  }

  let accessToken;
  try {
    accessToken = await obterTokenGoogle();
  } catch (erro) {
    if (erro.message === 'credenciais-ausentes') {
      return responder(
        { ok: false, erro: 'credenciais-ausentes', mensagem: 'Validação não configurada no servidor.' },
        503,
      );
    }
    return responder({ ok: false, erro: 'autenticacao-google' }, 502);
  }

  let assinatura;
  try {
    assinatura = await consultarAssinatura(token, accessToken);
  } catch {
    return responder({ ok: false, erro: 'consulta-falhou' }, 502);
  }

  if (!assinatura) {
    return responder({ ok: false, erro: 'assinatura-nao-encontrada' }, 404);
  }

  // Confere o produto real devolvido pelo Google, não o que o cliente disse
  const itens = assinatura.lineItems || [];
  const itemValido = itens.find((i) => PRODUTOS[i.productId]);
  if (!itemValido) {
    return responder({ ok: false, erro: 'produto-nao-confere' }, 409);
  }

  const produto = PRODUTOS[itemValido.productId];
  const estado = ESTADOS[assinatura.subscriptionState] || 'desconhecido';
  const expiraEm = itemValido.expiryTime || null;
  const oferta = itemValido.offerDetails?.offerId || null;
  const emTrial = Boolean(oferta) && estado === 'ativa';

  const confirmada =
    assinatura.acknowledgementState === 'ACKNOWLEDGEMENT_STATE_ACKNOWLEDGED'
      ? true
      : await confirmarCompra(itemValido.productId, token, accessToken);

  return responder({
    ok: true,
    productId: itemValido.productId,
    plano: produto.plano,
    periodo: produto.periodo,
    estado,
    emTrial,
    oferta,
    expiraEm,
    confirmada,
    renovacaoAutomatica: Boolean(assinatura.autoRenewing),
    testPurchase: Boolean(assinatura.testPurchase),
  });
}
