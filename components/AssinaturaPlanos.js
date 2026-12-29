'use client';

// components/AssinaturaPlanos.js
// Tela de assinatura do Berit.
// Lê os preços da Play Store e inicia a compra.
// No navegador (fora do app instalado) mostra apenas a prévia, sem permitir comprar.

import { useEffect, useState } from 'react';
import { ORDEM_EXIBICAO, PRODUTOS } from '../lib/playBilling/produtos';
import {
  consultarProdutos,
  iniciarAssinatura,
  listarCompras,
  lojaDisponivel,
} from '../lib/playBilling/digitalGoods';

const COR_NAVY = '#1F3A5F';
const COR_DOURADO = '#D9A441';
const COR_CREME = '#FAF6EF';
const COR_BORDA = '#E3DED3';

// Recursos exibidos por plano. O Multimídia é exclusivo do Plus.
const RECURSOS = {
  essencial: [
    'Membros e perfis de acesso',
    'Agenda e eventos',
    'Notificações push da agenda',
  ],
  plus: [
    'Tudo do Essencial',
    'Tesouraria com consolidação e auditoria',
    'Conselho Fiscal em modo consulta',
    'Relatórios em PDF e Excel',
    'Bloco Multimídia completo',
  ],
};

const estilos = {
  pagina: {
    minHeight: '100vh',
    background: COR_CREME,
    padding: '24px 16px 48px',
    fontFamily:
      'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    color: COR_NAVY,
  },
  container: { maxWidth: '900px', margin: '0 auto' },
  titulo: { fontSize: '26px', fontWeight: 700, margin: '0 0 8px', letterSpacing: '-0.02em' },
  subtitulo: { fontSize: '15px', lineHeight: 1.6, margin: '0 0 24px', color: '#4A5868' },
  aviso: {
    background: '#FFF7E0',
    border: `1px solid ${COR_DOURADO}`,
    borderRadius: '10px',
    padding: '14px 16px',
    fontSize: '14px',
    lineHeight: 1.6,
    marginBottom: '24px',
  },
  grade: { display: 'grid', gap: '16px', gridTemplateColumns: '1fr' },
  cartao: {
    background: '#FFFFFF',
    border: `1px solid ${COR_BORDA}`,
    borderRadius: '14px',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  nomePlano: { fontSize: '17px', fontWeight: 700, margin: 0 },
  preco: { fontSize: '24px', fontWeight: 700, margin: 0, color: COR_NAVY },
  periodo: { fontSize: '14px', fontWeight: 400, color: '#6B7684' },
  selo: {
    display: 'inline-block',
    alignSelf: 'flex-start',
    background: '#F3EFE4',
    color: '#7A5B12',
    border: `1px solid ${COR_DOURADO}`,
    borderRadius: '999px',
    padding: '4px 10px',
    fontSize: '12px',
    fontWeight: 600,
  },
  lista: { margin: '4px 0 8px', paddingLeft: '18px', fontSize: '14px', lineHeight: 1.7, color: '#4A5868' },
  itemLista: { marginBottom: '2px' },
  botao: {
    marginTop: '8px',
    width: '100%',
    padding: '13px 16px',
    borderRadius: '10px',
    border: 'none',
    fontSize: '15px',
    fontWeight: 700,
    cursor: 'pointer',
    background: COR_NAVY,
    color: '#FFFFFF',
  },
  botaoInativo: {
    marginTop: '8px',
    width: '100%',
    padding: '13px 16px',
    borderRadius: '10px',
    border: `1px solid ${COR_BORDA}`,
    fontSize: '15px',
    fontWeight: 600,
    cursor: 'not-allowed',
    background: '#F0EDE6',
    color: '#8A929C',
  },
  mensagem: {
    marginTop: '20px',
    padding: '14px 16px',
    borderRadius: '10px',
    fontSize: '14px',
    lineHeight: 1.6,
  },
  carregando: { padding: '40px 0', textAlign: 'center', color: '#6B7684' },
};

export default function AssinaturaPlanos() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [comprando, setComprando] = useState(null);
  const [mensagem, setMensagem] = useState(null);
  const [assinaturaAtiva, setAssinaturaAtiva] = useState(null);
  const [noApp, setNoApp] = useState(false);

  useEffect(() => {
    let ativo = true;

    async function carregar() {
      const lista = await consultarProdutos();
      if (ativo) setProdutos(lista);

      setNoApp(lojaDisponivel());

      // Se o usuário já assinou, evita oferecer de novo
      const compras = await listarCompras();
      const ativa = compras.find((c) => c.chave) || null;
      if (ativo) setAssinaturaAtiva(ativa);
      if (ativo) setCarregando(false);
    }

    carregar();
    return () => { ativo = false; };
  }, []);

  async function handleAssinar(chave) {
    setComprando(chave);
    setMensagem(null);

    const resultado = await iniciarAssinatura(chave);

    if (!resultado.sucesso) {
      setComprando(null);
      if (resultado.erro !== 'cancelado') {
        setMensagem({
          tipo: 'erro',
          texto: resultado.mensagem || 'Não foi possível concluir a compra.',
        });
      }
      return;
    }

    // Envia o recibo ao servidor para validação.
    try {
      const resposta = await fetch('/api/assinatura/validar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: resultado.itemId,
          purchaseToken: resultado.purchaseToken,
          chave,
        }),
      });

      if (!resposta.ok) throw new Error('validacao');

      setMensagem({
        tipo: 'sucesso',
        texto: 'Assinatura ativada. Obrigado por apoiar o Berit.',
      });
    } catch {
      setMensagem({
        tipo: 'aviso',
        texto:
          'Pagamento aprovado. A liberação do plano será concluída em instantes — reabra o aplicativo em alguns minutos.',
      });
    }

    setComprando(null);
  }

  const mensagemCor = {
    erro: { background: '#FDECEC', border: '1px solid #E4A3A3', color: '#8A2B2B' },
    aviso: { background: '#FFF7E0', border: `1px solid ${COR_DOURADO}`, color: '#7A5B12' },
    sucesso: { background: '#ECF6EE', border: '1px solid #9CC9A6', color: '#245C33' },
  };

  return (
    <div style={estilos.pagina}>
      <div style={estilos.container}>
        <h1 style={estilos.titulo}>Escolha seu plano</h1>
        <p style={estilos.subtitulo}>
          O Berit é gratuito para igrejas de até 30 membros, com rol de membros e perfis de
          acesso. O Essencial acrescenta a Agenda e Eventos. O Plus reúne todos os módulos,
          incluindo tesouraria, relatórios e o Bloco Multimídia.
        </p>

        {!noApp && (
          <div style={estilos.aviso}>
            <strong>Prévia.</strong> A assinatura só pode ser feita dentro do aplicativo
            instalado pelo Google Play. Esta página está mostrando os valores de referência.
          </div>
        )}

        {assinaturaAtiva && (
          <div style={{ ...estilos.aviso, background: '#ECF6EE', border: '1px solid #9CC9A6', color: '#245C33' }}>
            Você já possui uma assinatura ativa. Para trocar de plano, cancele a atual
            pelo Google Play e assine a nova opção abaixo.
          </div>
        )}

        {carregando ? (
          <div style={estilos.carregando}>Carregando valores…</div>
        ) : (
          <div style={estilos.grade}>
            {ORDEM_EXIBICAO.map((chave) => {
              const produto = produtos.find((p) => p.chave === chave) || PRODUTOS[chave];
              const ehMensal = produto.periodo === 'mensal';
              const disponivel = produto.disponivel && noApp;
              const emAndamento = comprando === chave;

              return (
                <div key={chave} style={estilos.cartao}>
                  <h2 style={estilos.nomePlano}>{produto.nome}</h2>
                  <p style={estilos.preco}>
                    {produto.preco || '—'}
                    <span style={estilos.periodo}>
                      {ehMensal ? ' /mês' : ' /ano'}
                    </span>
                  </p>

                  {ehMensal && (
                    <span style={estilos.selo}>
                      30 dias grátis para novos assinantes
                    </span>
                  )}

                  {(() => {
                    const plano = produto.plano || (chave.startsWith('plus') ? 'plus' : 'essencial');
                    return (
                      <ul style={estilos.lista}>
                        {RECURSOS[plano].map((item) => (
                          <li key={item} style={estilos.itemLista}>{item}</li>
                        ))}
                      </ul>
                    );
                  })()}

                  <button
                    type="button"
                    disabled={!disponivel || emAndamento}
                    onClick={() => handleAssinar(chave)}
                    style={disponivel && !emAndamento ? estilos.botao : estilos.botaoInativo}
                  >
                    {emAndamento
                      ? 'Abrindo o Google Play…'
                      : disponivel
                        ? (ehMensal ? 'Começar os 30 dias' : 'Assinar')
                        : 'Disponível apenas no aplicativo'}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {mensagem && (
          <div style={{ ...estilos.mensagem, ...mensagemCor[mensagem.tipo] }}>
            {mensagem.texto}
          </div>
        )}
      </div>
    </div>
  );
}
