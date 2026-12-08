

import { defineConfig } from "eslint/config";
import js from "@eslint/js";

export default defineConfig([
  {
    files: ["scripts/**/*.{js,cjs,mjs}"],

    ...js.configs.recommended,

    languageOptions: {
      globals: {
        // Browser features used by Country Explorer
        document: "readonly",
        localStorage: "readonly",
        fetch: "readonly",
        console: "readonly",
        window: "readonly",
        alert: "readonly",
        confirm: "readonly",
        location: "readonly",
      },
    },
  },
]);
