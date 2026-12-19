import { linkCheckout, useProduto } from "../produto.js";

const Check = () => (
  <span className="check" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.4">
      <path d="M4 12.5l5 5 11-11" />
    </svg>
  </span>
);

const AVATARES = ["avatar-1.webp", "avatar-2.webp", "avatar-3.webp", "avatar-4.webp"];

export default function Hero() {
  const { CONFIG, PRODUTO, HERO } = useProduto();
  return (
    <header className="hero" id="hero">
      <div className="wrap hero-grid">
        <span className="badge-pill">
          <span className="dot" aria-hidden="true" /> {HERO.badge}
        </span>

        <h1>
          Domine o Edital da CETESB e{" "}
          <span className="hero-teal">garanta a aprovação</span> que paga{" "}
          <span className="hero-hl">{HERO.salario} por mês.</span>
        </h1>

        <div
          className="hero-art"
          role="img"
          aria-label="Coleção digital CETESB: capa, mapas visuais e consulta no celular"
        >
          <div className="product-art product-art--hero">
            <img
              className="product-sheet sheet-left"
              src={HERO.folhaEsq}
              alt=""
              width="954"
              height="1349"
              loading="eager"
            />
            <img
              className="product-sheet sheet-right"
              src={HERO.folhaDir}
              alt=""
              width="954"
              height="1349"
              loading="eager"
            />
            <div className="product-book">
              <img
                src={PRODUTO.capa}
                alt={`Capa do material ${PRODUTO.nome}`}
                width="894"
                height="1263"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <div className="product-phone">
              <div className="phone-speaker" />
              <img
                src={PRODUTO.capa}
                alt=""
                width="894"
                height="1263"
                loading="eager"
              />
            </div>
          </div>
        </div>

        <div className="hero-copy">
          <p className="lead">
            {PRODUTO.totalMapas} mapas mentais para estudar de forma inteligente, em poucas horas por dia, e garantir sua aprovação no
            dia {CONFIG.dataProva.slice(0, 5)}.
          </p>

          <ul className="hero-bullets">
            <li>
              <Check /> Aprenda mais em menos tempo de cadeira, mesmo trabalhando o dia inteiro
            </li>
            <li>
              <Check /> Cada tema do edital em uma página que o cérebro guarda de verdade
            </li>
            <li>
              <Check /> Pegadinhas da FCC destacadas antes da prova, não na correção
            </li>
          </ul>

          <a href={linkCheckout(CONFIG.checkout)} className="btn btn--lg hero-cta">
            QUERO O MAPA DA APROVAÇÃO <span className="arr" aria-hidden="true">→</span>
          </a>

          <div className="uso-linha">
            <div className="uso-avs" aria-hidden="true">
              {AVATARES.map((arq) => (
                <img key={arq} src={`${CONFIG.raiz}img/${arq}`} alt="" width="44" height="44" loading="lazy" decoding="async" />
              ))}
            </div>
            <p>
              Cobre o edital inteiro, <strong>{HERO.deAte}, nas {PRODUTO.areas}</strong>.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
