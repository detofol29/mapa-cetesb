import { useState } from "react";
import { useProduto } from "../produto.js";

export default function Comparacao() {
  const { COMPARACAO } = useProduto();
  const [pos, setPos] = useState(50);
  return (
    <section className="sec comparacao">
      <div className="wrap">
        <div className="centro">
          <h2>Texto corrido ou mapa mental?</h2>
          <p className="lead">
            À esquerda, o texto corrido de sempre, o mesmo das leis e constituições intermináveis. À direita, o mapa mental. Arraste e
            compare.
          </p>
        </div>
        <div className="comp" style={{ "--pos": `${pos}%` }}>
          <img src={COMPARACAO.img} alt={COMPARACAO.alt} width="954" height="1349" loading="lazy" />
          <div className="comp-texto" aria-hidden="true">
            <p className="comp-rotulo">{COMPARACAO.rotulo}</p>
            {COMPARACAO.texto.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <div className="comp-linha" aria-hidden="true"><span>⟷</span></div>
          <input
            type="range"
            min="0"
            max="100"
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label="Arraste para comparar o texto da lei com o mapa mental"
          />
        </div>
        <p className="centro comp-nota">
          O conteúdo é o mesmo, e a norma continua sendo a fonte. <b>A diferença é quanto disso fica na sua memória no dia da prova.</b>
        </p>
        <p className="centro comp-credito">{COMPARACAO.credito}</p>
      </div>
    </section>
  );
}
