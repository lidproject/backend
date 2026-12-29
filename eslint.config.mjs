// @ts-check
import eslint from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import prettier from "eslint-config-prettier";
import globals from "globals";
import tseslint from "typescript-eslint";

/** @param {string} tsconfigRootDir */
export const nestConfig = (tsconfigRootDir) =>
  defineConfig(
    globalIgnores(["dist/**", "**/*.mjs", "**/prisma7.config.ts", "scripts/**"]),
    eslint.configs.recommended,
    tseslint.configs.recommendedTypeChecked,
    prettier,
    {
      languageOptions: {
        globals: { ...globals.node, ...globals.jest },
        parserOptions: { projectService: true, tsconfigRootDir },
      },
      rules: {
        '@typescript-eslint/no-explicit-any': 'warn',
        '@typescript-eslint/no-floating-promises': 'error',
        '@typescript-eslint/no-unsafe-argument': 'warn',
      },
    },
  )
