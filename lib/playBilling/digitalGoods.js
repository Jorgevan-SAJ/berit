// lib/playBilling/digitalGoods.js
// Ponte entre o Berit (PWA/TWA) e o Google Play.
// Usa a Digital Goods API, que é o único caminho de cobrança disponível
// dentro de um app empacotado como TWA — a biblioteca nativa não existe aqui.
//
// IMPORTANTE: estas funções só funcionam no app instalado a partir da Play Store.
// No navegador (desktop ou web) getDigitalGoodsService não existe e o app
// deve tratar como "loja indisponível", nunca como erro.

import {
  PACOTE_APP,
  ESCOPO_BILLING,
  PRODUTOS,
  ORDEM_EXIBICAO,
  produtoPorChave,
  productIdDe,
  basePlanIdDe,
  precoFallback,
} from './produtos';

// ------------------------------------------------------------------
// Disponibilidade
// ------------------------------------------------------------------

export function lojaDisponivel() {
  return (
    typeof window !== 'undefined' &&
    typeof window.getDigitalGoodsService === 'function'
  );
}

// Retorna o serviço ou null quando não estamos no app instalado.
export async function obterServico() {
  if (!lojaDisponivel()) return null;
  try {
    return await window.getDigitalGoodsService(ESCOPO_BILLING);
  } catch (erro) {
    console.warn('[playBilling] Serviço de cobrança indisponível:', erro);
    return null;
  }
}

// ------------------------------------------------------------------
// Formatação de preço
// ------------------------------------------------------------------

// O Play devolve o preço como objeto { value, currency }.
// Nunca exibir o objeto direto — vira "[object Object]" na tela.
export function formatarPreco(price, moedaPadrao = 'BRL') {
  if (!price) return null;
  const valor = Number(price.value);
  if (!Number.isFinite(valor)) return null;
  try {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: price.currency || moedaPadrao,
    }).format(valor);
  } catch {
    return `${price.currency || moedaPadrao} ${valor.toFixed(2)}`;
  }
}

// ------------------------------------------------------------------
// Consulta de catálogo
// ------------------------------------------------------------------

// Cada assinatura tem UM único plano base. Mesmo assim, consultamos duas
// formas de identificador, porque o Play pode exigir o formato composto
// "productId:basePlanId" para planos base criados recentemente.
// A primeira resposta válida vence.
function candidatosDeId(chave) {
  const produto = produtoPorChave(chave);
  return [produto.productId, `${produto.productId}:${produto.basePlanId}`];
}

/**
 * Consulta os preços na loja.
 * Retorna sempre uma lista com as quatro chaves, mesmo que a loja falhe —
 * nesse caso usa o preço de fallback e marca origem: 'fallback'.
 */
export async function consultarProdutos(chaves = ORDEM_EXIBICAO) {
  const servico = await obterServico();

  if (!servico) {
    return chaves.map((chave) => ({
      chave,
      ...PRODUTOS[chave],
      preco: precoFallback(chave),
      origem: 'fallback',
      disponivel: false,
    }));
  }

  const porProdutoId = {};
  const idsConsultados = chaves.flatMap(candidatosDeId);

  try {
    const detalhes = await servico.getDetails(idsConsultados);
    (detalhes || []).forEach((item) => {
      // Normaliza "produto:baseplan" de volta para o productId puro
      const productId = String(item.itemId || '').split(':')[0];
      if (productId) porProdutoId[productId] = item;
    });
  } catch (erro) {
    console.warn('[playBilling] Falha ao consultar preços:', erro);
  }

  return chaves.map((chave) => {
    const produto = PRODUTOS[chave];
    const item = porProdutoId[produto.productId];

    if (!item) {
      return {
        chave,
        ...produto,
        preco: precoFallback(chave),
        origem: 'fallback',
        disponivel: false,
      };
    }

    return {
      chave,
      ...produto,
      preco: formatarPreco(item.price),
      precoBruto: item.price || null,
      descricao: item.description || produto.nome,
      origem: 'loja',
      disponivel: true,
    };
  });
}

// ------------------------------------------------------------------
// Compra
// ------------------------------------------------------------------

/**
 * Inicia a compra de uma assinatura.
 * Retorna { sucesso, itemId, purchaseToken, erro }.
 *
 * Sobre o teste grátis: a elegibilidade é decidida pelo Google, não pelo app.
 * A regra "Nunca tiveram nenhuma assinatura" está na oferta, no Console.
 * Se o usuário for elegível, o Play aplica os 30 dias automaticamente;
 * se não for, cobra direto. O app não escolhe isso.
 */
export async function iniciarAssinatura(chave) {
  const produto = produtoPorChave(chave);

  const servico = await obterServico();
  if (!servico) {
    return {
      sucesso: false,
      erro: 'loja-indisponivel',
      mensagem:
        'A assinatura só pode ser feita no aplicativo instalado pelo Google Play.',
    };
  }

  // Descobre qual identificador a loja aceita para este produto
  let itemId = null;
  for (const candidato of candidatosDeId(chave)) {
    try {
      const detalhes = await servico.getDetails([candidato]);
      if (detalhes && detalhes.length > 0) {
        itemId = detalhes[0].itemId;
        break;
      }
    } catch {
      // tenta o próximo formato
    }
  }

  if (!itemId) {
    return {
      sucesso: false,
      erro: 'produto-nao-encontrado',
      mensagem: `O produto ${produto.productId} não foi encontrado na loja.`,
    };
  }

  if (typeof window.PaymentRequest !== 'function') {
    return {
      sucesso: false,
      erro: 'payment-request-indisponivel',
      mensagem: 'Este dispositivo não suporta o fluxo de pagamento do Google Play.',
    };
  }

  const metodo = {
    supportedMethods: ESCOPO_BILLING,
    data: { sku: itemId },
  };

  const detalhesPagamento = {
    total: {
      label: produto.nome,
      amount: { currency: 'BRL', value: '0' },
    },
  };

  let request;
  try {
    request = new window.PaymentRequest([metodo], detalhesPagamento);
  } catch (erro) {
    return {
      sucesso: false,
      erro: 'payment-request-invalido',
      mensagem: 'Não foi possível preparar o pagamento.',
    };
  }

  try {
    const podePagar = await request.canMakePayment();
    if (!podePagar) {
      return {
        sucesso: false,
        erro: 'pagamento-indisponivel',
        mensagem: 'O Google Play não está disponível nesta conta ou neste aparelho.',
      };
    }
  } catch {
    // Alguns dispositivos não implementam canMakePayment; seguimos em frente
  }

  try {
    const resposta = await request.show();
    const token = resposta?.details?.purchaseToken || null;

    return {
      sucesso: true,
      itemId,
      purchaseToken: token,
      bruto: resposta?.details || null,
    };
  } catch (erro) {
    // O usuário fechou a tela de pagamento ou a compra foi recusada
    const cancelado = erro?.name === 'AbortError' || /cancel/i.test(String(erro?.message));
    return {
      sucesso: false,
      erro: cancelado ? 'cancelado' : 'falha-na-compra',
      mensagem: cancelado
        ? 'Compra cancelada.'
        : 'A compra não foi concluída.',
    };
  }
}

// ------------------------------------------------------------------
// Assinatura ativa
// ------------------------------------------------------------------

/**
 * Lista as assinaturas que a loja conhece para esta conta.
 * Serve para reenviar o recibo ao servidor ao abrir o app — caso o usuário
 * tenha fechado a tela antes da confirmação.
 */
export async function listarCompras() {
  const servico = await obterServico();
  if (!servico) return [];

  try {
    const compras = await servico.listPurchases();
    return (compras || []).map((item) => {
      const productId = String(item.itemId || '').split(':')[0];
      return {
        itemId: item.itemId,
        productId,
        chave: Object.keys(PRODUTOS).find(
          (k) => PRODUTOS[k].productId === productId,
        ) || null,
        purchaseToken: item.purchaseToken || null,
        confirmada: Boolean(item.acknowledged),
      };
    });
  } catch (erro) {
    console.warn('[playBilling] Falha ao listar compras:', erro);
    return [];
  }
}

// Nome de exibição para o app, a partir do productId recebido da loja
export function chaveDaCompra(productId) {
  return Object.keys(PRODUTOS).find((k) => PRODUTOS[k].productId === productId) || null;
}

export { PACOTE_APP, productIdDe, basePlanIdDe };
