import { defineConfig } from "vite-plus";
import { house } from "./lint/house.mjs";

export default defineConfig({
  ...house(),
});
