import { bindings, defineConfig } from "cf/config";
export default defineConfig({
 accountId: "9165aebd66d30c971b7f7da862c66521",
 worker: {
  name: "aggiellion",
  entrypoint: "./worker.ts",
  compatibilityDate: "2026-12-21",
  env: {
   ANALYTICS_DB: bindings.d1({id:"9ced8d96-638d-4330-b4ba-631e58175252"}),
   AGGIELLION_GOOGLE_CLIENT_ID: bindings.secret(),
   AGGIELLION_GOOGLE_CLIENT_SECRET: bindings.secret(),
   AGGIELLION_ADMIN_EMAIL: bindings.secret()
  }
 },
});
