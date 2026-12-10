import { instagramHref, site, whatsappHref } from "@/lib/site";
import { Carrossel } from "./carrossel";

// Content mirrors the client's reference page (Ana Clara Nóbrega.html). Change copy here.

const temas = [
  { n: "01", t: "Entender o que sentimos", a: "Dar nome às emoções e perceber de onde elas vêm." },
  { n: "02", t: "Padrões e relações", a: "Como pensamentos, emoções e comportamentos se conectam." },
  { n: "03", t: "Mais gentileza consigo", a: "Autocobrança, culpa e a relação com a comida, sem rótulos." },
  { n: "04", t: "Hábitos no dia a dia", a: "O que as neurociências mostram sobre estresse, rotina e escolhas." },
];

const posgraduacoes = [
  {
    t: "Terapia Cognitivo-Comportamental",
    a: "Aprofundamento em uma das abordagens com maior respaldo científico em saúde mental.",
  },
  {
    t: "Comportamento Alimentar",
    a: "Estudo da relação entre emoções, hábitos e alimentação, em diálogo com a Nutrição.",
  },
];

const faq = [
  {
    q: "Como funcionará a primeira sessão?",
    a: "Será uma conversa para a gente se conhecer. Você conta o que te trouxe até aqui e o que espera da terapia, e eu explico como vamos trabalhar: frequência, valores e combinados. É o momento de tirar todas as dúvidas.",
  },
  {
    q: "O atendimento é online ou presencial?",
    a: "Será das duas formas: online, por videochamada, para qualquer cidade do Brasil, e presencial em Goiânia. No online, você só precisa de internet e de um lugar reservado, onde possa falar à vontade.",
  },
  {
    q: "Com que frequência serão as sessões?",
    a: "Em geral, uma vez por semana. A frequência será combinada com você, de acordo com o seu momento e os seus objetivos.",
  },
  { q: "Quanto tempo durará cada sessão?", a: "Cada sessão terá 50 minutos." },
  {
    q: "As sessões serão sigilosas?",
    a: "Sim. Tudo o que você compartilhar ficará entre nós, como determina o Código de Ética Profissional do Psicólogo.",
  },
  {
    q: "Quanto tempo dura o processo terapêutico?",
    a: "Depende do que te traz e dos objetivos de cada pessoa. Na Terapia Cognitivo-Comportamental, o progresso é revisado em conjunto ao longo do caminho, para que você saiba onde está e para onde vai.",
  },
  {
    q: "Posso fazer terapia com você mesmo sem ter transtorno alimentar?",
    a: "Sim, pode! Não é preciso ter transtorno alimentar para fazer terapia. Atenderei demandas diversas.",
  },
];

export default function Home() {
  return (
    <>
      <header>
        <div className="wrap">
          <nav>
            <a className="logo" href="#topo">
              {site.nomeCurto}
            </a>
            <ul>
              <li><a href="#temas">Temas</a></li>
              <li><a href="#posgraduacoes">Pós</a></li>
              <li><a href="#trajetoria">Trajetória</a></li>
              <li><a href="#faq">Dúvidas</a></li>
            </ul>
            <a className="btn sm wpp" href={whatsappHref} target="_blank" rel="noopener">
              WhatsApp
            </a>
          </nav>
        </div>
      </header>

      <main id="topo">
        <section className="hero">
          <div className="wrap">
            <div className="hero-text">
              <h1>{site.nomeCurto}</h1>
              <p className="sub">
                Meu diferencial é a Terapia Cognitivo-Comportamental, uma abordagem baseada em evidências científicas. Meu olhar é
                voltado a adolescentes e adultos, com clareza, ética e acolhimento.
              </p>
              <p className="quote">“Ciência com acolhimento.”</p>
              <a className="btn wpp" href={whatsappHref} target="_blank" rel="noopener">
                Falar pelo WhatsApp
              </a>
            </div>
            <div className="hero-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={site.foto} alt={`Retrato de ${site.nomeCurto}`} fetchPriority="high" />
            </div>
          </div>
        </section>

        <section id="temas">
          <div className="wrap">
            <div className="eyebrow">O que eu estudo</div>
            <h2>
              Temas que guiam o <em>meu olhar</em>
            </h2>
            <div className="rows">
              {temas.map((t) => (
                <div key={t.n} className="row">
                  <span className="n">{t.n}</span>
                  <div>
                    <h3>{t.t}</h3>
                    <p>{t.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="posgraduacoes" className="bg-soft">
          <div className="wrap">
            <div className="eyebrow">Formação continuada</div>
            <h2>
              Duas <em>pós-graduações</em>
            </h2>
            <div className="pos">
              {posgraduacoes.map((p) => (
                <div key={p.t} className="card">
                  <small>Pós-graduação</small>
                  <h3>{p.t}</h3>
                  <p>{p.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="trajetoria" className="bg-white">
          <div className="wrap">
            <div className="eyebrow" style={{ textAlign: "center" }}>
              Trajetória
            </div>
            <h2 style={{ textAlign: "center" }}>
              Minha <em>trajetória</em>
            </h2>
            <p className="lead" style={{ margin: "0 auto", textAlign: "center" }}>
              Alguns momentos da minha formação em Psicologia.
            </p>
            <Carrossel total={site.trajetoria.length}>
              {site.trajetoria.map((m) => (
                <figure key={m.foto} className="slide" style={{ margin: 0 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.foto} alt={m.alt} loading="lazy" style={{ objectPosition: m.posicao }} />
                  <p>{m.legenda}</p>
                </figure>
              ))}
            </Carrossel>
          </div>
        </section>

        <section id="faq" className="bg-beige">
          <div className="wrap">
            <div className="eyebrow">Perguntas frequentes</div>
            <h2>
              Ficou alguma <em>dúvida?</em>
            </h2>
            <div className="faq">
              {faq.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contato" className="cta">
          <div className="wrap">
            <h2>
              Vamos <em>conversar?</em>
            </h2>
            <p>Clique no botão para falar comigo pelo WhatsApp ou acompanhe meus conteúdos no Instagram.</p>
            <p style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center", margin: 0 }}>
              <a className="btn wpp" href={whatsappHref} target="_blank" rel="noopener">
                Falar pelo WhatsApp
              </a>
              <a className="btn ghost" href={instagramHref} target="_blank" rel="noopener">
                @{site.instagram}
              </a>
            </p>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          {site.nome} · {site.cidade}
          {site.crp ? ` · CRP ${site.crp}` : null}
          <br />
          Conteúdo de caráter educativo, que não substitui atendimento psicológico. Este site não atende emergências: em crise,
          ligue 188 (CVV, 24 horas) ou 192 (SAMU).
        </div>
      </footer>
    </>
  );
}
