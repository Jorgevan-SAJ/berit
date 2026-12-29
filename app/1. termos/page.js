import Link from 'next/link'

export const metadata = {
  title: 'Termos de Serviço — Berit',
  description: 'Termos de Serviço da plataforma Berit — Gestão Eclesiástica.',
}

const VERSAO = '1.0'
const DATA = '28 de dezembro de 2026'
const FORNECEDOR =
  'JORGEVAN ALVES DA SILVA, pessoa física, inscrito no CPF sob o nº 541.735.905-04, com endereço na Rua Juventino Almeida, 156 - Sobradinho, Santo Antônio de Jesus, Bahia'
const CONTATO = 'beritapp.oficial@gmail.com'

const SECOES = [
  {
    titulo: '1. Disposições iniciais e identificação das partes',
    itens: [
      '1.1 Este instrumento estabelece as condições de uso da plataforma Berit, doravante "Plataforma", oferecida pelo responsável identificado no item 1.2, doravante "Fornecedor", à igreja ou instituição religiosa que a contrata, doravante "Igreja" ou "Titular".',
      `1.2 O Fornecedor é ${FORNECEDOR}. Canal oficial de contato: ${CONTATO}.`,
      '1.3 A Igreja manifesta o aceite destes Termos no momento do cadastro, ficando o registro eletrônico de data e hora armazenado na Plataforma como prova do consentimento. O aceite dado pelo responsável vincula a Igreja, que declara possuir poderes para tanto.',
      '1.4 Integram estes Termos, para todos os fins, a Política de Privacidade publicada nas rotas /privacidade e /igreja/[slug]/privacidade, cujo conteúdo prevalece em matéria de tratamento de dados pessoais.',
      '1.5 O uso da Plataforma após alteração destes Termos implica aceite da versão vigente, nos termos da seção 16.',
    ],
  },
  {
    titulo: '2. Definições',
    itens: [
      '2.1 Para os fins deste instrumento, adotam-se as seguintes definições: (a) Plataforma: o conjunto de aplicações web e móveis oferecidas sob a marca Berit; (b) Igreja: a pessoa jurídica ou entidade religiosa titular da conta; (c) Administrador: o usuário de perfil admin_master, com poderes de governança total; (d) Usuário Credenciado: a pessoa física autorizada pela Igreja a acessar a Plataforma sob um dos perfis funcionais; (e) Conteúdo da Igreja: os dados inseridos ou enviados pela Igreja e seus Usuários Credenciados, incluindo cadastros de membros, lançamentos financeiros, eventos, materiais multimídia e pedidos de acolhimento; (f) Dados Pessoais: toda informação relacionada a pessoa natural identificada ou identificável, na forma do art. 5º, I, da Lei nº 13.709/2018 (LGPD); (g) Plano: a modalidade de contratação descrita na seção 5; (h) Assinatura: o contrato de plano pago adquirido junto à Google Play; (i) Loja: a Google Play Store; (j) Período de Teste: o prazo de uso gratuito descrito na seção 6; (k) Modo Consulta: o estado em que a consulta permanece liberada e a escrita fica bloqueada, conforme a seção 7.',
    ],
  },
  {
    titulo: '3. Objeto e descrição do serviço',
    itens: [
      '3.1 O objeto é a disponibilização, em regime de software como serviço, de ferramentas de gestão eclesiástica para uso interno da Igreja, estruturadas em módulos: Rol de Membros (com congregações, importação e exportação, autocadastro moderado e arquivo de inativos); Tesouraria (livro caixa, abas financeiras, categorias, consolidação de período, auditoria com conferência cruzada e relatórios em PDF e Excel); Conselho Fiscal (consulta em modo somente leitura); Relatórios Executivos; Agenda e Eventos (eventos permanentes e de data única, com expiração automática e Sala de Material); Bloco Multimídia (posto de trabalho da equipe de mídia, aviso "Estamos ao vivo", Sala de Material por evento e canal público de envio de materiais por link); Notificações push; Perfis de Acesso; Configurações da Igreja; Diretório Público com página pública da igreja; Canais de Acolhimento (oração e orientação espiritual); e recurso de contribuição por chave Pix.',
      '3.2 A Plataforma é acessível por navegador, na condição de aplicativo web progressivo instalável, e por aplicativo Android distribuído pela Loja sob o identificador br.com.berit.app, cujo uso se sujeita cumulativamente aos termos da Google.',
      '3.3 A Plataforma funciona em arquitetura multiusuário com isolamento por instituição, de modo que os dados de cada Igreja são segregados dos das demais.',
      '3.4 O Fornecedor presta o serviço em regime de meios, não se obrigando a resultado determinado, e não exerce atividade de consultoria contábil, jurídica, tributária ou de auditoria.',
    ],
  },
  {
    titulo: '4. Cadastro, conta e credenciais de acesso',
    itens: [
      '4.1 A conta é da Igreja, e não do usuário individual. O administrador que cria a conta atua em nome da instituição.',
      '4.2 O cadastro pode ocorrer por iniciativa da própria Igreja, em página pública, ou por credenciamento promovido pelo Administrador, hipótese em que o Usuário Credenciado recebe senha provisória e é obrigado a definir senha pessoal no primeiro acesso.',
      '4.3 A Igreja e o Administrador respondem pela veracidade das informações prestadas, pela exatidão dos e-mails informados e pela adequação das credenciais criadas.',
      '4.4 O Administrador responde pela guarda das credenciais que cria ou compartilha, respondendo a Igreja pelos atos praticados por meio delas.',
      '4.5 O perfil Administrador não pode rebaixar nem inativar a si próprio, por trava existente na interface e no banco de dados.',
      '4.6 A Igreja pode definir uma chave de recuperação de administrador, exibida uma única vez, destinada ao restabelecimento emergencial de acesso em caso de impedimento de todos os administradores. A guarda e o sigilo dessa chave são de responsabilidade exclusiva da Igreja, que se obriga a armazená-la fora da Plataforma. O Fornecedor não tem acesso ao conteúdo da chave.',
      '4.7 O uso da Plataforma por Usuário Credenciado pressupõe capacidade civil plena e idade igual ou superior a 18 anos.',
      '4.8 A Igreja obriga-se a comunicar de imediato o Fornecedor em caso de suspeita de acesso indevido, para as providências de bloqueio e de registro.',
    ],
  },
  {
    titulo: '5. Planos, preços e contratação',
    itens: [
      '5.1 A Plataforma é oferecida em três planos, com as seguintes características e preços:',
      '5.2 Os valores são expressos em reais e os preços efetivamente praticados são os exibidos pela Loja no momento da contratação, observado que a Loja aplica arredondamento de faixa de preço, razão pela qual os valores anuais podem apresentar terminação em centavos.',
      '5.3 No plano Básico, o cadastro do 31º membro ativo é bloqueado pelo sistema, com orientação de mudança de plano.',
      '5.4 A contratação dos planos Essencial e Plus é realizada por meio da Loja, com cobrança processada pela Google. A Assinatura renova-se automaticamente ao término de cada ciclo, mensal ou anual, até que o cancelamento seja efetuado pelo próprio ambiente da Loja.',
      '5.5 O cancelamento, o reembolso e a gestão de meios de pagamento seguem as regras da Google. O cancelamento não gera restituição proporcional do período já transcorrido, salvo política própria da Loja.',
      '5.6 A contratação dos planos pagos pressupõe o uso do aplicativo instalado a partir da Loja em dispositivo Android. Outras formas de contratação, quando disponibilizadas, serão objeto de condições próprias e comunicadas previamente.',
      '5.7 O Fornecedor pode criar, alterar ou descontinuar planos, com aviso prévio de 30 dias, observado o item 16.3 quanto aos efeitos sobre Assinaturas em curso.',
      '5.8 O plano gratuito não é objeto de cobrança e não exige meio de pagamento.',
    ],
    tabelaPlanos: true,
  },
  {
    titulo: '6. Período de teste',
    itens: [
      '6.1 O Período de Teste é oferecido como oferta de teste gratuito da Loja, com duração de 30 dias, aplicável às Assinaturas mensais do Essencial e do Plus.',
      '6.2 A elegibilidade ao Período de Teste é determinada pela Google, segundo a regra de revogação de titularidade "nunca tiveram nenhuma assinatura", aplicada por aplicativo. A Igreja que já tiver tido qualquer assinatura no Berit não faz jus à nova oferta, ainda que em plano diferente.',
      '6.3 Não havendo cancelamento até o último dia do Período de Teste, a Loja realiza a cobrança automática no 31º dia, iniciando-se o ciclo da Assinatura.',
      '6.4 O Período de Teste não rebaixa a Igreja ao plano gratuito. O encerramento sem contratação conduz ao Modo Consulta.',
      '6.5 Igrejas cadastradas antes da adoção do regime de loja podem estar em período de teste interno de 30 dias, concedido no momento do cadastro, cuja contagem se inicia na criação da conta.',
    ],
  },
  {
    titulo: '7. Modo Consulta, inadimplência e consequências',
    itens: [
      '7.1 Encerrado o Período de Teste sem contratação, ou verificado o inadimplemento de Assinatura, a Igreja é conduzida ao Modo Consulta.',
      '7.2 No Modo Consulta ficam bloqueadas as operações de escrita nos módulos — cadastro, edição, exclusão, importação e consolidação —, permanecendo integralmente liberada a consulta aos dados já registrados e mantida a página pública da Igreja no Diretório Público.',
      '7.3 O Modo Consulta não implica perda, exclusão ou ocultação de dados. Regularizada a contratação, a escrita é restabelecida imediatamente.',
      '7.4 Igrejas que recebam concessão de acesso vitalício ou de cortesia ficam fora do Modo Consulta, por decisão do Fornecedor registrada no cadastro da Igreja.',
      '7.5 A Igreja em Modo Consulta poderá exportar seus dados a qualquer momento, inclusive para fins de guarda externa.',
    ],
  },
  {
    titulo: '8. Obrigações da Igreja',
    itens: [
      '8.1 A Igreja obriga-se a prestar informações verdadeiras, completas e atualizadas no cadastro.',
      '8.2 A Igreja é a controladora dos dados pessoais que insere na Plataforma, competindo-lhe definir as finalidades e a base legal do tratamento, bem como atender aos direitos dos titulares de seus membros e congregados. Tratando-se de dados de convicção religiosa, classificados como dado pessoal sensível pelo art. 5º, II, da LGPD, a Igreja responde pela obtenção do consentimento específico e destacado, ou pela verificação de outra hipótese legal aplicável.',
      '8.3 A Igreja responde por todo Conteúdo da Igreja inserido, inclusive por materiais de terceiros enviados por meio do canal público de envio de arquivos, obrigando-se a obter as autorizações necessárias, especialmente de imagem e de voz.',
      '8.4 A Igreja obriga-se a manter cópia externa dos dados que repute essenciais, não se valendo a Plataforma como único repositório da informação institucional.',
      '8.5 É vedado à Igreja: (a) compartilhar credenciais de acesso com pessoas estranhas à instituição; (b) ceder o acesso a outra igreja ou entidade; (c) fracionar o uso para contornar o limite de membros do plano gratuito; (d) utilizar o canal público de envio de materiais para arquivos de origem ilícita; (e) inserir na Plataforma dados de terceiros sem autorização.',
      '8.6 A Igreja responde pela veracidade dos dados que publica no Diretório Público, obrigando-se a corrigir ou a solicitar exclusão quando houver erro.',
      '8.7 A Igreja obriga-se a manter endereço eletrônico válido para recebimento de comunicações.',
    ],
  },
  {
    titulo: '9. Obrigações do Fornecedor',
    itens: [
      '9.1 O Fornecedor obriga-se a disponibilizar a Plataforma conforme o plano contratado, com observância da legislação aplicável.',
      '9.2 O Fornecedor adota medidas técnicas e administrativas de segurança compatíveis com o porte do serviço, entre as quais o isolamento de dados por instituição, controles de acesso por perfil, políticas de segurança em nível de linha, criptografia em trânsito e registro de ações sensíveis.',
      '9.3 O Fornecedor atua como operador dos dados pessoais, no sentido do art. 5º, VII, da LGPD, seguindo as instruções da Igreja e não utilizando os dados para finalidade própria.',
      '9.4 O Fornecedor comunicará à Igreja, em prazo razoável, incidente de segurança que envolva dados pessoais de que tenha ciência, com as informações disponíveis.',
      '9.5 O Fornecedor prestará suporte por meio do canal indicado no item 1.2, em horário comercial, sem compromisso de nível de serviço de caráter crítico ou de atendimento presencial.',
      '9.6 O Fornecedor poderá realizar manutenções programadas, com aviso prévio sempre que possível, e manutenções emergenciais sem aviso.',
    ],
  },
  {
    titulo: '10. Conteúdo e propriedade intelectual',
    itens: [
      '10.1 O Conteúdo da Igreja é de titularidade exclusiva da Igreja, que conserva o direito de exportá-lo e de solicitá-lo nos termos da seção 11.',
      '10.2 O código-fonte, a arquitetura, a marca, o layout, a identidade visual, os textos e a documentação da Plataforma são de titularidade exclusiva do Fornecedor, protegidos pela legislação de propriedade intelectual.',
      '10.3 O Fornecedor concede à Igreja licença de uso limitada, não exclusiva, intransferível e revogável, restrita ao acesso à Plataforma na modalidade contratada.',
      '10.4 É vedado à Igreja: (a) realizar engenharia reversa, descompilação ou tentativa de extração do código; (b) copiar, revender, sublicenciar ou disponibilizar a Plataforma a terceiros; (c) utilizar a Plataforma ou qualquer de seus elementos para desenvolver produto concorrente; (d) remover avisos de propriedade.',
    ],
  },
  {
    titulo: '11. Dados pessoais e Lei Geral de Proteção de Dados',
    itens: [
      '11.1 A Igreja é controladora e o Fornecedor é operador dos dados pessoais tratados na Plataforma, nos termos do art. 5º, VI e VII, da LGPD.',
      '11.2 O tratamento observa a Política de Privacidade publicada nas rotas indicadas no item 1.4, que descreve as categorias de dados, as finalidades, os fornecedores nomeados e os prazos.',
      '11.3 São suboperadores os serviços de infraestrutura e de comunicação nomeados na Política de Privacidade, entre eles Supabase, Vercel, Brevo e Google Play, com os quais o Fornecedor mantém relação contratual.',
      '11.4 A Igreja, na condição de controladora, atende diretamente aos titulares quanto aos dados que insere. O Fornecedor atende às requisições do titular quanto aos dados de cadastro de usuários e mantém canal próprio para esse fim, descrito na Política de Privacidade.',
      '11.5 O Administrador pode, a qualquer tempo, promover a exclusão do cadastro da Igreja, ato irreversível que retira a Igreja do Diretório Público e elimina os dados vinculados. A eliminação alcança também a conta de acesso do titular, por rotina administrativa própria, com registro de protocolo de auditoria.',
      '11.6 O Fornecedor mantém rotina de eliminação dos materiais multimídia vinculados a eventos cuja data já tenha passado, conforme a Política de Privacidade, sem prejuízo de outros prazos nela previstos.',
      '11.7 A Igreja, como controladora, indica o seu encarregado de proteção de dados; o Fornecedor mantém o canal do item 1.2 para comunicações relativas à privacidade.',
    ],
  },
  {
    titulo: '12. Uso aceitável e vedações',
    itens: [
      '12.1 É proibido utilizar a Plataforma para: (a) fins ilícitos ou que violem direitos de terceiros; (b) difusão de conteúdo discriminatório, ofensivo ou que atente contra a dignidade da pessoa; (c) divulgação de dados de terceiros sem autorização; (d) coleta automatizada de dados do Diretório Público; (e) tentativa de burlar limites de plano, controles de perfil ou mecanismos de segurança; (f) sobrecarga deliberada da infraestrutura; (g) criação de cadastros falsos no Diretório Público; (h) uso dos canais de acolhimento para envio de mensagens em massa não solicitadas; (i) fraude financeira, inclusive mediante lançamentos falsos em nome da Igreja.',
      '12.2 Verificada violação, o Fornecedor poderá suspender preventivamente o acesso, sem prejuízo das medidas legais cabíveis, comunicando a Igreja com a maior brevidade possível.',
    ],
  },
  {
    titulo: '13. Disponibilidade, limitações e dependências de terceiros',
    itens: [
      '13.1 O serviço é prestado na modalidade "como disponível". O Fornecedor não garante operação ininterrupta ou livre de erros.',
      '13.2 A Plataforma depende de serviços de terceiros, entre eles a Loja, provedores de infraestrutura de banco de dados e hospedagem, provedores de envio de e-mail e redes de comunicação, cujas indisponibilidades não são imputáveis ao Fornecedor.',
      '13.3 O canal público de envio de materiais aceita arquivos de até 50 MB por arquivo, sujeito ainda às políticas de armazenamento do serviço de infraestrutura.',
      '13.4 A Plataforma é instrumento de apoio à gestão. Não substitui escrituração contábil oficial, assessoria jurídica ou tributária, nem produz fé pública.',
      '13.5 O Fornecedor não responde por indisponibilidade decorrente de caso fortuito ou força maior, inclusive eventos climáticos, falhas de operadora ou incidentes de provedores.',
    ],
  },
  {
    titulo: '14. Limitação de responsabilidade',
    itens: [
      '14.1 O Fornecedor não responde por lucros cessantes, perda de oportunidade, perda de dados decorrente de falha de guarda externa pela própria Igreja, nem por danos indiretos ou extrapatrimoniais.',
      '14.2 O Fornecedor não responde pelo conteúdo inserido pela Igreja, nem por decisões de gestão tomadas com base nas informações registradas.',
      '14.3 A responsabilidade civil do Fornecedor, quando reconhecida, fica limitada ao montante efetivamente pago pela Igreja nos 12 meses anteriores ao evento.',
      '14.4 As limitações não afastam a responsabilidade por dolo ou culpa grave, nem direitos indisponíveis, na forma da legislação.',
    ],
  },
  {
    titulo: '15. Suspensão e rescisão',
    itens: [
      '15.1 A Igreja pode, a qualquer tempo, cancelar a Assinatura na Loja e, querendo, excluir o cadastro nos termos do item 11.5.',
      '15.2 O Fornecedor pode rescindir o acesso em caso de violação destes Termos, inadimplência prolongada, uso ilícito ou determinação de autoridade competente, mediante aviso, salvo urgência.',
      '15.3 Encerrado o contrato, o Fornecedor franqueará à Igreja a exportação dos dados por prazo razoável, após o que se procederá à eliminação, conforme a Política de Privacidade.',
      '15.4 A rescisão não gera direito a indenização, sem prejuízo do que dispõe a legislação consumerista, quando aplicável.',
    ],
  },
  {
    titulo: '16. Vigência e alteração destes Termos',
    itens: [
      '16.1 Os Termos vigoram enquanto a conta estiver ativa.',
      '16.2 O Fornecedor pode alterar estes Termos, mediante comunicação por e-mail ou aviso na Plataforma, com antecedência mínima de 30 dias. O uso continuado após o prazo implica aceite da versão vigente.',
      '16.3 Alterações de preço não afetam a Assinatura em curso antes do ciclo de renovação seguinte.',
      '16.4 A versão vigente é sempre a publicada nas rotas indicadas no item 1.4, mantendo-se o registro das versões anteriores.',
    ],
  },
  {
    titulo: '17. Comunicações',
    itens: [
      '17.1 As comunicações entre as partes são válidas quando enviadas ao endereço eletrônico indicado no cadastro da Igreja ou ao endereço do item 1.2, e por avisos exibidos na própria Plataforma.',
      '17.2 Cabe à Igreja manter seu endereço atualizado, respondendo pelo não recebimento por desatualização.',
    ],
  },
  {
    titulo: '18. Lei aplicável e foro',
    itens: [
      '18.1 Aplica-se a este instrumento a legislação brasileira.',
      '18.2 Fica eleito o foro da Comarca de Santo Antônio de Jesus, Estado da Bahia, para dirimir controvérsias decorrentes destes Termos, com renúncia a qualquer outro, por mais privilegiado que seja, ressalvada a competência legalmente estabelecida quando aplicável.',
      '18.3 Antes de qualquer medida judicial, as partes comprometem-se a tentar solução amistosa pelo prazo de 30 dias, contado da comunicação escrita da controvérsia.',
    ],
  },
  {
    titulo: '19. Disposições gerais',
    itens: [
      '19.1 A nulidade ou a inaplicabilidade de qualquer cláusula não prejudica as demais.',
      '19.2 A tolerância quanto ao descumprimento de obrigação não constitui renúncia nem novação.',
      '19.3 A Igreja não pode ceder a posição contratual sem anuência prévia e escrita do Fornecedor.',
      '19.4 Os títulos das seções são meramente facilitadores de leitura.',
      '19.5 Estes Termos, em conjunto com a Política de Privacidade, constituem o acordo integral entre as partes quanto ao objeto.',
    ],
  },
  {
    titulo: '20. Aceite',
    itens: [
      '20.1 A Igreja declara que leu e compreendeu estes Termos e a Política de Privacidade e os aceita integralmente.',
      '20.2 O aceite é registrado eletronicamente na Plataforma, com data e hora, no momento do cadastro.',
      '20.3 Texto da declaração de aceite: "Declaro que li e concordo com os Termos de Serviço e com a Política de Privacidade."',
    ],
  },
]

const PLANOS = [
  [
    'Básico',
    'Gratuito. Rol de Membros e Perfis de Acesso, limitado a 30 membros ativos. Não inclui Tesouraria, Agenda e Multimídia.',
    'Gratuito',
  ],
  [
    'Essencial',
    'Básico acrescido do módulo Agenda e Eventos.',
    'R$ 39,90 mensal ou R$ 449,99 anual',
  ],
  [
    'Plus',
    'Todos os módulos disponíveis, incluindo Tesouraria, Conselho Fiscal, Relatórios e o Bloco Multimídia, além das melhorias futuras incorporadas à Plataforma.',
    'R$ 54,90 mensal ou R$ 599,99 anual',
  ],
]

export default function TermosPage() {
  return (
    <main style={{ maxWidth: 820, margin: '0 auto', padding: '32px 20px 64px', lineHeight: 1.7 }}>
      <p style={{ textAlign: 'center', fontSize: 12, letterSpacing: '0.16em', color: '#9E9E9E', textTransform: 'uppercase', marginBottom: 8 }}>
        Berit — Plataforma de Gestão Eclesiástica
      </p>
      <h1 style={{ textAlign: 'center', fontSize: 28, color: '#1F3A5F', margin: '0 0 6px' }}>Termos de Serviço</h1>
      <p style={{ textAlign: 'center', color: '#777', fontSize: 13, marginTop: 0 }}>
        Versão {VERSAO} — {DATA}
      </p>

      {SECOES.map((secao) => (
        <section key={secao.titulo} style={{ marginTop: 28 }}>
          <h2 style={{ fontSize: 17, color: '#1F3A5F', marginBottom: 10 }}>{secao.titulo}</h2>

          {secao.tabelaPlanos && (
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14, margin: '4px 0 14px' }}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', padding: '8px 10px', borderBottom: '2px solid #1F3A5F' }}>Plano</th>
                  <th style={{ textAlign: 'left', padding: '8px 10px', borderBottom: '2px solid #1F3A5F' }}>Conteúdo</th>
                  <th style={{ textAlign: 'left', padding: '8px 10px', borderBottom: '2px solid #1F3A5F' }}>Preço</th>
                </tr>
              </thead>
              <tbody>
                {PLANOS.map(([nome, conteudo, preco]) => (
                  <tr key={nome}>
                    <td style={{ padding: '8px 10px', borderBottom: '1px solid #E5E0D5', fontWeight: 600 }}>{nome}</td>
                    <td style={{ padding: '8px 10px', borderBottom: '1px solid #E5E0D5' }}>{conteudo}</td>
                    <td style={{ padding: '8px 10px', borderBottom: '1px solid #E5E0D5' }}>{preco}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {secao.itens.map((item, i) => (
            <p key={i} style={{ margin: '0 0 10px', fontSize: 15, color: '#2E2E2E', textAlign: 'justify' }}>
              {item}
            </p>
          ))}
        </section>
      ))}

      <p style={{ marginTop: 36, fontSize: 13, color: '#777', fontStyle: 'italic' }}>
        Versão {VERSAO}, de {DATA}. Responsável técnico: Jorgevan.
      </p>

      <p style={{ marginTop: 24, fontSize: 14 }}>
        <Link href="/privacidade" style={{ color: '#1F3A5F' }}>Política de Privacidade</Link>
        {' · '}
        <Link href="/exclusao" style={{ color: '#1F3A5F' }}>Exclusão de dados</Link>
        {' · '}
        <Link href="/igrejas" style={{ color: '#1F3A5F' }}>Diretório</Link>
      </p>
    </main>
  )
}
