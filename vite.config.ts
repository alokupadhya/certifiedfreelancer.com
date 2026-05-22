import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

export default defineConfig(({ command, mode }) => {
  // Statically replace import.meta.env.VITE_* with values from .env files.
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const define: Record<string, string> = {};
  for (const [key, value] of Object.entries(env)) {
    define[`import.meta.env.${key}`] = JSON.stringify(value);
  }

  // Static build for GitHub Pages: DEPLOY_TARGET=pages drops the Cloudflare
  // Worker plugin and prerenders routes to static HTML instead. BASE_PATH lets
  // CI serve the site from a project subpath (https://<user>.github.io/<repo>/).
  const isPages = process.env.DEPLOY_TARGET === "pages";
  const base = process.env.BASE_PATH || "/";

  return {
    define,
    base,
    server: { host: "::", port: 8080 },
    resolve: {
      alias: { "@": `${process.cwd()}/src` },
      // Keep a single copy of React/TanStack across the dep graph.
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@tanstack/react-query",
        "@tanstack/query-core",
      ],
    },
    plugins: [
      tailwindcss(),
      tsConfigPaths({ projects: ["./tsconfig.json"] }),
      // Cloudflare Workers output is only built for the (default) Worker target;
      // the Pages target is fully static, and dev lets TanStack Start serve SSR.
      ...(command === "build" && !isPages
        ? [cloudflare({ viteEnvironment: { name: "ssr" } })]
        : []),
      tanstackStart({
        // Fail the build if client code imports server-only modules.
        importProtection: {
          behavior: "error",
          client: {
            files: ["**/server/**"],
            specifiers: ["server-only"],
          },
        },
        ...(isPages
          ? // Static export: prerender every route to HTML, no running server.
            { prerender: { enabled: true, crawlLinks: true }, pages: [{ path: "/" }] }
          : // Worker build: route SSR through src/server.ts (our error wrapper).
            { server: { entry: "server" } }),
      }),
      viteReact(),
    ],
  };
});
