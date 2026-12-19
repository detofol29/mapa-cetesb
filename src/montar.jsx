import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/poppins/latin-600.css";
import "@fontsource/poppins/latin-700.css";
import "@fontsource/poppins/latin-800.css";
import "./estilos.css";
import App from "./App.jsx";
import { ProdutoContext } from "./produto.js";

export function montar(produto) {
  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <ProdutoContext value={produto}>
        <App />
      </ProdutoContext>
    </StrictMode>
  );
}
