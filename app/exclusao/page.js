export const metadata = {
  title: "Exclusão de dados — Berit",
  description: "Como solicitar a exclusão da sua conta e dos seus dados no Berit.",
};

export default function Exclusao() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-slate-700">
      <h1 className="text-3xl font-bold text-slate-900">Exclusão de conta e dados</h1>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">Quem tem dados no Berit</h2>
      <p className="mt-2">
        O Berit é uma plataforma de gestão para igrejas. A área pública — consultar igrejas,
        favoritar, enviar pedidos de oração e cadastrar uma congregação — pode ser usada sem
        criar conta e sem informar dados pessoais.
      </p>
      <p className="mt-2">
        A conta de acesso é criada apenas para pessoas credenciadas por uma igreja (administração,
        tesouraria, secretaria e conselho fiscal). Somente essas contas possuem dados armazenados
        vinculados a uma pessoa.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">Como excluir sua conta</h2>
      <ol className="mt-2 list-decimal space-y-1 pl-6">
        <li>Acesse o Berit com o seu e-mail e senha.</li>
        <li>Abra <strong>Configurações</strong> da igreja.</li>
        <li>Vá até o final da página e toque em <strong>Excluir Cadastro (LGPD)</strong>.</li>
        <li>Confirme a exclusão nas duas etapas de confirmação exibidas.</li>
      </ol>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">O que é excluído</h2>
      <ul className="mt-2 list-disc space-y-1 pl-6">
        <li>Seu login e seus dados de acesso.</li>
        <li>Os dados da igreja, incluindo cadastro, membros e congregados.</li>
        <li>Lançamentos da tesouraria e demais registros vinculados.</li>
      </ul>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">Prazo</h2>
      <p className="mt-2">
        A exclusão é imediata após a confirmação. Não mantemos cópia dos dados após a conclusão.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">Se você não conseguir acessar</h2>
      <p className="mt-2">
        Se você faz parte da equipe de uma igreja e perdeu o acesso, escreva para{" "}
        <a className="text-blue-700 underline" href="mailto:beritapp.oficial@gmail.com">
          beritapp.oficial@gmail.com
        </a>{" "}
        informando o e-mail cadastrado e o nome da igreja. A exclusão é executada pela nossa
        equipe em até 5 dias úteis.
      </p>

      <h2 className="mt-8 text-xl font-semibold text-slate-900">Dados de membros da igreja</h2>
      <p className="mt-2">
        Os dados de membros e congregados pertencem à igreja e são gerenciados por ela. Nesse caso,
        o titular deve procurar a administração da própria igreja, responsável pela guarda e pelo
        uso dessas informações.
      </p>
    </main>
  );
}
