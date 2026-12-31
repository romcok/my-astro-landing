// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

/* Your own content lives in my/, which Git ignores. Without it the page is built from example/. */
const me = existsSync(new URL("./my/config.json", import.meta.url)) ? "my" : "example";
console.log(`Content from ${me}/`);
const { site } = JSON.parse(
  readFileSync(new URL(`./${me}/config.json`, import.meta.url), "utf8"),
);

export default defineConfig({
  site,
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: { "@me": fileURLToPath(new URL(`./${me}`, import.meta.url)) },
    },
  },
});
