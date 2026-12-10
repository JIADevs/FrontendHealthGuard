// Lets `node --test` run the app's pure TypeScript (Node strips the types itself):
// `@helu/ui` points at the kit's pure modules, and extensionless relative imports get `.ts`.
// shortcut: only pure .ts modules load here (no React Native, no JSX); components need jest-expo.
import { registerHooks } from "node:module";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const shim = new URL("./helu-ui.ts", import.meta.url).href;

registerHooks({
  resolve(specifier, context, next) {
    if (specifier === "@helu/ui") return next(shim, context);
    if (specifier.startsWith(".") && !/\.[cm]?[jt]sx?$/.test(specifier) && context.parentURL) {
      const url = new URL(`${specifier}.ts`, context.parentURL);
      if (existsSync(fileURLToPath(url))) return next(url.href, context);
    }
    return next(specifier, context);
  },
  load(url, context, next) {
    // The repo's .ts files are ES modules; saying so up front skips Node's CommonJS guess and its warning.
    return next(url, url.endsWith(".ts") ? { ...context, format: "module-typescript" } : context);
  },
});
