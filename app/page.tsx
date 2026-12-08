import { Monograma } from "@/lib/marca";
import { instagramHref, site, whatsappHref } from "@/lib/site";

const perguntas = [
  {
    q: "Por que eu como sem fome?",
    a: "Comer emocional, beliscar no automático e a comida como alívio.",
  },
  {
    q: "Por que a comida vira culpa?",
    a: "Restrição, compulsão e a promessa de que amanhã vai ser diferente.",
  },
  {
    q: "Por que toda dieta termina igual?",
    a: "Regras rígidas, efeito sanfona e a sensação de ter falhado de novo.",
  },
  {
    q: "Por que nunca parece suficiente?",
    a: "Autocobrança, perfeccionismo e uma relação difícil com o próprio corpo.",
  },
];

function Lacuna({ children, campo }: { children: string; campo: string }) {
  return (
    <span className="fill" data-fill={campo}>
      {children}
    </span>
  );
}

export default function Home() {
  const crp = site.crp ? `CRP ${site.crp}` : null;

  const faq: { q: string; a: React.ReactNode }[] = [
    {
      q: "Como funciona a primeira sessão?",
      a: "É uma conversa para a gente se conhecer. Você conta o que te trouxe até aqui e o que espera da terapia, e eu explico como vamos trabalhar: frequência, valores e combinados. É o momento de tirar todas as dúvidas.",
    },
    {
      q: "Preciso ter um transtorno alimentar para começar?",
      a: "Não. Muita gente chega querendo comer com menos culpa, entender a fome emocional ou fazer as pazes com o próprio corpo. Não é preciso ter um diagnóstico para buscar ajuda.",
    },
    {
      q: "A terapia envolve dieta?",
      a: "Não. A terapia cuida da sua relação com a comida, não do cardápio. Quando faz sentido, o acompanhamento pode caminhar junto com nutricionista ou médico, cada um no seu papel.",
    },
    {
      q: "O atendimento é online?",
      a: "Sim, todo o atendimento é por videochamada, para qualquer cidade do Brasil. Você só precisa de internet e de um lugar reservado, onde possa falar à vontade.",
    },
    {
      q: "Com que frequência são as sessões?",
      a: "Em geral, uma vez por semana. A frequência é combinada com você, de acordo com o seu momento e os seus objetivos.",
    },
    {
      q: "Quanto tempo dura cada sessão?",
      a: site.duracao ? `Cada sessão dura ${site.duracao}. Esse tempo é todo seu.` : <Lacuna campo="duracao">duração a informar</Lacuna>,
    },
    {
      q: "As sessões são sigilosas?",
      a: "Sim. Tudo o que você compartilha fica entre nós, como determina o Código de Ética Profissional do Psicólogo.",
    },
    {
      q: "Quanto custa? Atende por plano de saúde?",
      a: (
        <>
          {site.valor ? `O valor é ${site.valor}.` : <Lacuna campo="valor">valor a informar</Lacuna>} O atendimento é particular, com recibo emitido pelo Receita Saúde. Com ele, você pode pedir reembolso ao seu plano, se ele oferecer; a central do convênio informa quanto é devolvido por sessão.
        </>
      ),
    },
    {
      q: "Quanto tempo dura o processo terapêutico?",
      a: "Depende do que te traz e dos objetivos de cada pessoa. Na TCC, o progresso é revisado em conjunto ao longo do caminho, para que você saiba onde está e para onde vai.",
    },
  ];

  return (
    <>
      <a className="skip" href="#main">
        Pular para o conteúdo
      </a>

      <header className="nav container">
        <a className="logo" href="/" aria-label="Ana Clara Nóbrega, psicóloga, página inicial">
          <Monograma className="logo__mark" />
          <span className="logo__type" aria-hidden="true">
            
          </span>
        </a>
        <a className="nav__action" href={whatsappHref} target="_blank">
          Agendar
        </a>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <figure
            className="hero__photo"
            data-slot="retrato"
            data-alt="Retrato de Ana Clara em luz natural, da cintura para cima, olhando para a câmera"
          >
            {site.foto ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={site.foto} alt={`${site.nome}, psicóloga`} width={1200} height={1500} fetchPriority="high" />
            ) : (
              <span className="portrait__stand" aria-hidden="true">
                ?
              </span>
            )}
          </figure>
          <div className="hero__fade" aria-hidden="true" />
          <div className="hero__inner container">
            <div className="hero__text">
              <h1 id="hero-title" className="hero__title">
                <span className="hero__pre">O que você anda</span>
                <span className="hero__word">sentindo?</span>
              </h1>
              <div className="hero__foot">
                <p className="hero__lede">
                  <span className="hero__name">{site.nomeCurto}</span>
                  Psicóloga pós-graduanda em comportamento alimentar e TCC, com atendimento online.
                </p>
                <a className="btn" href={whatsappHref} target="_blank">
                  Agendar pelo WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="band band--field" aria-labelledby="perguntas-title">
          <div className="container">
            <h2 id="perguntas-title" className="lead-in">
              O que costuma trazer alguém aqui
            </h2>
            <ul className="questions">
              {perguntas.map((p) => (
                <li key={p.q} className="question">
                  <p className="question__q">{p.q}</p>
                  <p className="question__a">{p.a}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="band tcc container" aria-labelledby="tcc-title">
          <h2 id="tcc-title" className="split">
            <span className="split__pre">Na Terapia Cognitivo-Comportamental,</span>
            <span className="split__word">o que muda?</span>
          </h2>
          <div className="tcc__answer">
            <p>Você aprende a perceber os pensamentos por trás do prato, e a responder diferente.</p>
          </div>
        </section>

        <section className="band about container" aria-labelledby="sobre-title">
            <h2 id="sobre-title" className="split">
              <span className="split__pre">Quem vai te ouvir?</span>
              <span className="split__name">Ana Clara de Azevedo Nóbrega</span>
            </h2>
            <dl className="facts">
              <div>
                <dt>Psicóloga clínica</dt>
                <dd>{crp ?? <Lacuna campo="crp">CRP 09/número a informar</Lacuna>}</dd>
              </div>
              <div>
                <dt>Área</dt>
                <dd>Comportamento alimentar</dd>
              </div>
              <div>
                <dt>Abordagem</dt>
                <dd>Terapia Cognitivo-Comportamental</dd>
              </div>
            </dl>
        </section>

        <section className="band faq container" aria-labelledby="faq-title">
          <h2 id="faq-title" className="split faq__head">
            <span className="split__pre">Ficou alguma</span>
            <span className="split__word">dúvida?</span>
          </h2>
          <div className="faq__list">
            {faq.map((f) => (
              <details key={f.q} className="faq__item">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contato" className="band band--field close" aria-labelledby="contato-title">
          <div className="container close__inner">
            <h2 id="contato-title" className="close__title">
              Vamos marcar uma primeira conversa?
            </h2>
            <div className="close__actions">
              {site.whatsapp ? (
                <>
                  <a className="btn btn--on-field" href={whatsappHref} target="_blank">
                    Agendar pelo WhatsApp
                  </a>
                  <a className="link-on-field" href={instagramHref} target="_blank">
                    Instagram @{site.instagram}
                  </a>
                </>
              ) : (
                <a className="btn btn--on-field" href={instagramHref} target="_blank" >
                  Falar pelo Instagram
                </a>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer container">
        <div className="footer__brand">
          <Monograma className="footer__monogram" />
          <p className="footer__mark">{site.nomeCurto}</p>
        </div>
        <div className="footer__cols">
          <p>
            {site.nome}
            <br />
            Psicóloga{crp ? `, ${crp}` : ""}
            <br />
            {site.cidade}
          </p>
          <p>
            {site.whatsapp ? (
              <>
                <a href={whatsappHref} target="_blank">WhatsApp</a>
                <br />
              </>
            ) : null}
            <a href={instagramHref} target="_blank">Instagram</a>
          </p>
          <p className="footer__care">
            Este site não atende emergências. Em crise, ligue 188 (CVV, 24 horas) ou 192 (SAMU).
          </p>
        </div>
      </footer>
    </>
  );
}
