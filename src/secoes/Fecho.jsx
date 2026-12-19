import Cta from "../Cta.jsx";
import { dataPorExtenso, useProduto } from "../produto.js";

export default function Fecho() {
  const { CONFIG, PRODUTO } = useProduto();
  return (
    <section className="fecho">
      <div className="wrap centro">
        <p className="fecho-olho">A PROVA É DIA {dataPorExtenso(CONFIG.dataProva).toUpperCase()}</p>
        <h2>
          As horas de estudo passam. <span className="hl">A vaga na CETESB fica.</span>
        </h2>
        <p className="lead">{PRODUTO.totalMapas} mapas, todo o conteúdo do edital nas {PRODUTO.areas}, um tema por página.</p>
        <Cta grande />
        <p className="fecho-micro">Acesso imediato · Pagamento único · Garantia de 7 dias</p>
      </div>
    </section>
  );
}
