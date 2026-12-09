import { instagramHref, site, whatsappHref } from "@/lib/site";
import { Carrossel } from "./carrossel";

const beneficios = [
  {
    t: "Entender o que você sente",
    a: "Dar nome às emoções e perceber de onde elas vêm.",
  },
  {
    t: "Relações mais saudáveis",
    a: "Perceber seus padrões e se colocar com mais clareza.",
  },
  {
    t: "Mais gentileza com você",
    a: "Responder de outro jeito à autocobrança e à culpa.",
  },
  {
    t: "Ferramentas para o dia a dia",
    a: "Estratégias práticas para os momentos difíceis, entre uma sessão e outra.",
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
      q: "Quanto tempo dura o processo terapêutico?",
      a: "Depende do que te traz e dos objetivos de cada pessoa. Na Terapia Cognitivo-Comportamental, o progresso é revisado em conjunto ao longo do caminho, para que você saiba onde está e para onde vai.",
    },
  ];

  return (
    <>
      <a className="skip" href="#main">
        Pular para o conteúdo
      </a>

      <header className="nav container">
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
              <h1 id="hero-title" className="hero__name">
                <span>Ana Clara</span>
                <span>Nóbrega</span>
              </h1>
              <div className="hero__foot">
                <p className="hero__lede">
                  Psicóloga pós-graduanda em comportamento alimentar e Terapia Cognitivo-Comportamental, com atendimento online.
                </p>
                <a className="btn" href={whatsappHref} target="_blank">
                  Agendar pelo WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="band band--well" aria-labelledby="beneficios-title">
          <div className="benefits container">
            <h2 id="beneficios-title" className="split">
              <span className="split__pre">Quais são os benefícios da</span>
              <span className="split__word">terapia?</span>
            </h2>
            <p className="benefits__intro">Cada processo tem o seu ritmo, e a terapia não faz promessas.</p>
            <ol className="benefits__list">
              {beneficios.map((b) => (
                <li key={b.t} className="benefit">
                  <h3 className="benefit__t">{b.t}</h3>
                  <p>{b.a}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="band trajetoria container" aria-labelledby="trajetoria-title">
          <h2 id="trajetoria-title" className="split">
            <span className="split__pre">Minha</span>
            <span className="split__word">trajetória</span>
          </h2>
          <p className="trajetoria__intro">Alguns momentos da minha formação em psicologia.</p>
          <Carrossel total={site.trajetoria.length} rotulo="Fotos da trajetória de Ana Clara">
            {site.trajetoria.map((m, i) => (
              <div key={i} className="slide" role="group" aria-roledescription="slide" aria-label={`${i + 1} de ${site.trajetoria.length}`}>
                <figure className="slide__fig">
                  <div
                    className="slide__foto"
                    data-slot="trajetoria"
                    data-alt={m.alt || "Foto de um momento da formação de Ana Clara"}
                  >
                    {m.foto ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img className="slide__img" src={m.foto} alt={m.alt || m.legenda} loading="lazy" />
                    ) : (
                      <span className="slide__stand" aria-hidden="true">
                        Foto {i + 1}
                      </span>
                    )}
                  </div>
                  <figcaption className="slide__legenda">
                    {m.legenda || <Lacuna campo="legenda">legenda a informar</Lacuna>}
                  </figcaption>
                </figure>
              </div>
            ))}
          </Carrossel>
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
        <p className="footer__mark">{site.nomeCurto}</p>
        <div className="footer__cols">
          <p>
            {site.nome}
            <br />
            Psicóloga, {crp ?? <Lacuna campo="crp">CRP 09/número a informar</Lacuna>}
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
