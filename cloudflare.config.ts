import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  accountId: "ac881ac39e2d61290a9eab1414ec3131",
  worker: defineWorker({
    name: "team401-website",
    domains: ["team401.org"],
    workersDev: true,
    previewUrls: true,
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-11-28",
    compatibilityFlags: ["nodejs_compat"],
    assets: {
      notFoundHandling: "none",
      runWorkerFirst: ["/_vinext/static-cache/*"],
    },
    images: {
      urlTransformations: {
        enabled: true,
      },
    },
    env: {
      ASSETS: bindings.assets(),
    },
    observability: {
      enabled: true,
      logs: { enabled: true, invocationLogs: true },
      traces: { enabled: true },
    },
  }),
});
