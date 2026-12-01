/// <reference types="vitest" />
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// GitHub Pages serves a project site from https://<owner>.github.io/<repository>/, so the build
// needs base "/<repository>/". In GitHub Actions the repository comes from GITHUB_REPOSITORY
// ("owner/repository"), so a renamed repository needs no edit here. A user or organisation site
// (a repository named <owner>.github.io) is served from the root. Outside GitHub Actions the base
// stays "/", so `npm run dev`, `npm run build` and `npm run preview` work locally as before.
// `--base` on the command line still overrides this.
function githubPagesBase(): string {
  const repository = process.env.GITHUB_REPOSITORY?.split("/")[1];
  if (process.env.GITHUB_ACTIONS !== "true" || !repository) return "/";
  if (repository.endsWith(".github.io")) return "/";
  return `/${repository}/`;
}

export default defineConfig({
  base: githubPagesBase(),
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "node",
  },
});
