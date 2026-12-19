import { createContext, useContext } from "react";

// Cada página de vendas monta o App com um produto de src/produtos/ (ver montar.jsx).
export const ProdutoContext = createContext(null);

export function useProduto() {
  return useContext(ProdutoContext);
}

/* Link do checkout com os parâmetros de campanha da visita (utm_*, src, sck),
   para a plataforma de pagamento saber de qual anúncio veio cada venda. */
export function linkCheckout(checkout) {
  if (!checkout) return "#oferta";
  const url = new URL(checkout);
  new URLSearchParams(window.location.search).forEach((valor, chave) => {
    if ((/^utm_/.test(chave) || chave === "src" || chave === "sck") && !url.searchParams.has(chave)) {
      url.searchParams.set(chave, valor);
    }
  });
  return url.toString();
}

const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

// "07/03/2027" → "7 de março"
export function dataPorExtenso(data) {
  const [dia, mes] = data.split("/").map(Number);
  return `${dia} de ${MESES[mes - 1]}`;
}
