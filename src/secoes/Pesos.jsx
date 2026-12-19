import { useProduto } from "../produto.js";

export default function Pesos() {
  const { PESOS } = useProduto();
  return (
    <section className="sec pesos">
      <div className="wrap">
        <div className="centro">
          <h2>
            Os Conhecimentos Específicos valem <span className="hl">{PESOS.destaque}</span>.
          </h2>
          <p className="lead">{PESOS.lead}</p>
        </div>
        <div className="partes">
          {PESOS.partes.map((p) => (
            <article key={p.titulo} className={`parte c-${p.cor}`}>
              <header>
                <div>
                  <small>{p.grupo}</small>
                  <h3>{p.titulo}</h3>
                </div>
                <span className="parte-n"><b>{p.mapas}</b>mapas</span>
              </header>
              <p className="parte-peso">
                {p.info} · <b>{p.destaque}</b>
              </p>
              <ul className="chips">
                {p.temas.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <p className="centro pesos-redacao">{PESOS.regra}</p>
      </div>
    </section>
  );
}
