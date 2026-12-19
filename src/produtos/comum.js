// O que é igual em todas as páginas de vendas do site.

export const LOJA = {
  email: "gdsoftwareoficial@gmail.com",
  razaoSocial: "GD SOFTWARE",
  cnpj: "63.787.420/0001-80",
};

export const PASSOS = [
  { titulo: "Pague com Pix ou cartão", texto: "Pagamento único e seguro, processado pela plataforma de pagamento." },
  { titulo: "Receba no seu e-mail", texto: "Assim que o pagamento é aprovado, o acesso ao PDF chega no e-mail da compra. Confira também o spam." },
  { titulo: "Estude onde quiser", texto: "Abra no celular, no computador ou imprima em A4 quantas vezes quiser para o seu estudo." },
];

// Imagens de mapas geradas por scripts/gerar_previas.py na pasta `img` (relativa à página)
export function amostras(img, lista) {
  return lista.map((a) => ({ ...a, src: `${img}mapa-${String(a.n).padStart(3, "0")}.webp` }));
}
