import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Páginas servidas como pasta/index.html. Na hospedagem (Vercel) /rota abre rota/index.html;
// aqui o dev e o preview fazem o mesmo.
const PASTAS = [
  "/privacidade",
  "/termos",
  "/eng-ambiental-e-sanitaria",
  "/eng-ambiental-e-sanitaria/privacidade",
  "/eng-ambiental-e-sanitaria/termos",
];

function subpaginas() {
  const rewrite = (req, _res, next) => {
    if (req.url) {
      const [pathname, search = ""] = req.url.split("?");
      const pasta = pathname.replace(/\/$/, "");
      if (PASTAS.includes(pasta)) {
        req.url = `${pasta}/index.html` + (search ? `?${search}` : "");
      }
    }
    next();
  };
  return {
    name: "subpaginas",
    configureServer(server) {
      server.middlewares.use(rewrite);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite);
    },
  };
}

// base relativa: o dist/ funciona em qualquer pasta de qualquer hospedagem estática
export default defineConfig({
  base: "./",
  plugins: [subpaginas(), react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        "eng-ambiental-e-sanitaria": resolve(import.meta.dirname, "eng-ambiental-e-sanitaria/index.html"),
      },
    },
  },
});
