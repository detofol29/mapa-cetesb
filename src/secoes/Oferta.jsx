import Cta from "../Cta.jsx";
import { useProduto } from "../produto.js";

export default function Oferta() {
  const { CONFIG, INCLUI, PRODUTO } = useProduto();
  return (
    <section className="sec oferta" id="oferta">
      <div className="wrap">
        <h2 className="centro">Tudo o que será liberado para você hoje</h2>
        <div className="oferta-card">
          <span className="flash">⚡ {PRODUTO.totalMapas} MAPAS · {PRODUTO.paginas} PÁGINAS · ACESSO IMEDIATO</span>
          <div className="oferta-grid">
            <img src={PRODUTO.capaGrande} alt={`Capa do material ${PRODUTO.nome}`} width="1055" height="1491" loading="lazy" />
            <div>
              <h3>{PRODUTO.nome}</h3>
              <p className="oferta-sub">{PRODUTO.concurso} · {PRODUTO.edital}</p>
              <ul className="recv-list">
                {INCLUI.map((i) => (
                  <li key={i.b}><span><b>{i.b}</b>{i.t && <> {i.t}</>}</span></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="preco-box">
            {CONFIG.precoDe && <p className="preco-de">De <s>{CONFIG.precoDe}</s> por</p>}
            <p className="preco-agora">
              <span className="preco-prefixo">{CONFIG.numParcelas}</span>
              <span>{CONFIG.valorParcela}</span>
            </p>
            <p className="preco-parc">ou à vista por {CONFIG.preco}</p>
            <Cta grande className="btn-largo">QUERO MEUS {PRODUTO.totalMapas} MAPAS</Cta>
            <p className="preco-micro">Pagamento único. Sem mensalidade e sem assinatura.<br />Você recebe tudo na hora, direto no seu e-mail.</p>
            <ul className="selos-pgto" aria-label="Formas de pagamento">
              <li>Pix</li><li>Cartão de crédito</li><li>🔒 Compra segura</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
