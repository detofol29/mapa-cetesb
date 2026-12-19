import { linkCheckout, useProduto } from "./produto.js";

// O evento InitiateCheckout do Meta Pixel é disparado pela plataforma de pagamento ao abrir o checkout,
// por isso o botão é só um link: disparar aqui também duplicaria o evento.
export default function Cta({ children, grande = false, className = "" }) {
  const { CONFIG, PRODUTO } = useProduto();
  return (
    <a className={`btn${grande ? " btn-grande" : ""} ${className}`} href={linkCheckout(CONFIG.checkout)}>
      {children ?? `QUERO OS ${PRODUTO.totalMapas} MAPAS`}
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
    </a>
  );
}
