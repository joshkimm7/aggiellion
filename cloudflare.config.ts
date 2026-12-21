import { defineConfig } from "cf/config";

export default defineConfig({
  accountId: "9165aebd66d30c971b7f7da862c66521",
  worker: {
    name: "aggiellion",
    entrypoint: "./worker.ts",
    compatibilityDate: "2026-12-21",
  },
});
