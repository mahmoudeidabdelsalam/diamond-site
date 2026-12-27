import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  accountId: "831630f7897a228fdee55c4fea038db6",
  worker: defineWorker({
    name: "diamond-fa",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-17",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      IMAGES: bindings.images(),
      WORDPRESS_GRAPHQL_URL: bindings.text(process.env.WORDPRESS_GRAPHQL_URL || ""),
      PUBLIC_SITE_URL: bindings.text(process.env.PUBLIC_SITE_URL || ""),
    },
  }),
});
