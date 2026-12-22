import type { NextConfig } from "next";

/**
 * O site público continua pré-renderizado (páginas estáticas por padrão no
 * App Router). O que muda ao sair do `output: "export"` é a possibilidade de
 * ter rotas dinâmicas ao lado dele: /admin, /login, /api/* e /ir/whatsapp,
 * que precisam de servidor para autenticação e banco de dados.
 */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Mantido do export estático: preserva a barra final nas URLs (o formato
  // já indexado pelo Google) mesmo rodando em servidor agora.
  trailingSlash: true,

  async headers() {
    return [
      {
        // Reforça o robots.ts: o painel não deve ser indexado mesmo se
        // alguém linkar para ele por engano.
        source: "/(admin|login)/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },

  /**
   * Sitelinks de anúncios antigos apontam pra URLs que não existem mais
   * neste site (/pintura/..., /pintor/brasilia). Em vez de 404, manda pra
   * home — redirect temporário (307) porque essas URLs podem voltar a
   * existir no futuro. Cada caminho aparece com e sem barra final: com
   * trailingSlash:true ligado, não dá pra saber com certeza em que ordem o
   * Next resolve isso antes do redirect, então cobre os dois formatos.
   */
  async redirects() {
    const caminhosAntigos = [
      "/pintura/brasilia",
      "/pintura/fachada",
      "/pintura/comercial",
      "/pintor/brasilia",
    ];

    return caminhosAntigos.flatMap((caminho) => [
      { source: caminho, destination: "/", permanent: false },
      { source: `${caminho}/`, destination: "/", permanent: false },
    ]);
  },
};

export default nextConfig;
