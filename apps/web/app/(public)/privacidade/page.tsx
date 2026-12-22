import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacidade",
  description: "O que o Onde Tem Buteco registra, por quanto tempo e com quem compartilha.",
  alternates: { canonical: "/privacidade" },
};

const h2 = "mt-8 font-display text-[20px] font-semibold text-ink";
const p = "mt-3 font-body text-[14px] leading-relaxed text-ink-soft sm:text-[15px]";
const ul =
  "mt-3 list-disc space-y-1.5 pl-5 font-body text-[14px] leading-relaxed text-ink-soft sm:text-[15px]";
const a = "text-brand underline";

export default function PrivacidadePage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
      <p className="font-mono text-[11px] uppercase tracking-wide text-ink-muted">Privacidade</p>
      <h1 className="mt-1 font-display text-[32px] font-bold tracking-tight text-ink">
        O que este site registra
      </h1>
      <p className={p}>
        O Onde Tem Buteco é um site independente, feito por um fã, sem vínculo com o concurso Comida
        di Buteco. Esta página explica o que fica registrado quando você usa o site.
      </p>

      <h2 className={h2}>O que fica registrado no servidor</h2>
      <p className={p}>
        Como qualquer site, o servidor anota cada acesso: endereço IP, navegador, país aproximado,
        data e hora e a página pedida. Para entender como o site é usado, ele também anota, sem
        cookie e sem identificar você, algumas ações na página:
      </p>
      <ul className={ul}>
        <li>as páginas que você abre e de qual site você chegou (só o nome do site);</li>
        <li>
          o que você digita na busca e os filtros de cidade e bairro, com o número de resultados;
        </li>
        <li>
          os botecos que você toca no mapa e se usou o botão &quot;Usar minha localização&quot;;
        </li>
        <li>quando alguém favorita um boteco ou marca uma visita, sem dizer quem foi.</li>
      </ul>
      <p className={p}>
        Esses registros servem para contar visitas, ver o que as pessoas procuram e proteger o site
        contra ataques. Eles são apagados depois de 14 dias e não são vendidos nem cruzados com
        outros dados para descobrir quem você é.
      </p>

      <h2 className={h2}>Sua localização</h2>
      <p className={p}>
        O botão &quot;Usar minha localização&quot; usa a posição só dentro do seu navegador, para
        destacar o mapa. Ela não é enviada para o servidor nem guardada.
      </p>

      <h2 className={h2}>Se você entra com a conta Google</h2>
      <p className={p}>
        O login é opcional e serve para guardar favoritos e visitas. Nesse caso o site guarda seu
        nome, e-mail e foto da conta Google, os botecos que você favoritou e as visitas que marcou,
        enquanto a conta existir. Um cookie de sessão mantém você conectado; ele não é usado para
        mais nada.
      </p>

      <h2 className={h2}>Serviços de outras empresas</h2>
      <ul className={ul}>
        <li>
          <b>Cloudflare:</b> fica na frente do site para entregá-lo mais rápido e bloquear ataques,
          e por isso vê cada acesso.
        </li>
        <li>
          <b>OpenStreetMap e unpkg:</b> os desenhos do mapa e os ícones dos marcadores vêm dos
          servidores desses projetos, que recebem seu IP quando o mapa carrega.
        </li>
        <li>
          <b>Google:</b> faz o login, só se você escolher entrar.
        </li>
        <li>
          <b>Sentry:</b> recebe relatórios de erro. Em parte das visitas, e sempre que acontece um
          erro, também grava como a página se comportou, com os textos e campos escondidos, para
          ajudar a achar o defeito.
        </li>
      </ul>

      <h2 className={h2}>Seus direitos</h2>
      <p className={p}>
        Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir para saber o que foi registrado
        sobre você, pedir correção ou exclusão, inclusive da sua conta. Sem login, o site não sabe
        quem você é, então normalmente só dá para localizar um registro pelo IP e pela data e hora
        do acesso.
      </p>
      <p className={p}>
        Para esses pedidos ou qualquer dúvida sobre privacidade, escreva para{" "}
        <a href="mailto:contato@impronta.dev" className={a}>
          contato@impronta.dev
        </a>
        .
      </p>
    </main>
  );
}
