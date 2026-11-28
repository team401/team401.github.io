import { defineConfig } from "vite";
import vinext from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";
import { staticAssetsAdapter } from "@vinext/cloudflare/cache/static-assets-adapter";

export default defineConfig({
  optimizeDeps: {
    include: ["hoist-non-react-statics", "prop-types", "react-is"],
    needsInterop: ["hoist-non-react-statics", "prop-types", "react-is"],
  },
  plugins: [
    // vinext auto-injects @mdx-js/rollup with plugins from next.config
    vinext({
      cache: { cdn: staticAssetsAdapter() },
      prerender: { routes: "*" },
    }),
    cloudflare({
      viteEnvironment: {
        name: "rsc",
        childEnvironments: ["ssr"],
      },
    }),
  ],
});
