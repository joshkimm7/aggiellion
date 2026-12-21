import { bindings, defineConfig } from "cf/config";
export default defineConfig({
 accountId: "9165aebd66d30c971b7f7da862c66521",
 worker: {
  name: "aggiellion",
  entrypoint: "./worker.ts",
  compatibilityDate: "2026-12-21",
  assets: {runWorkerFirst:["/api/*","/admin","/admin/*"]},
  env: {
   ANALYTICS_DB: bindings.d1({id:"9ced8d96-638d-4330-b4ba-631e58175252",name:"aggiellion-analytics"}),
   AGGIELLION_ADMIN_PASSWORD: bindings.secret()
  }
 },
});
