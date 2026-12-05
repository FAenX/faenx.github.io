import js from "@eslint/js";
import tseslint from "typescript-eslint";
import astroPlugin from "eslint-plugin-astro";
import globals from "globals";

const tsBase = tseslint.configs.recommended[0];

export default [
  {
    ignores: [
      "build/**",
      "node_modules/**",
      ".astro/**",
      "public/**",
      "src/env.d.ts",
    ],
  },
  ...astroPlugin.configs["flat/recommended"],
  // typescript-eslint: JS rules + parser scoped to .ts files
  {
    files: ["**/*.ts"],
    ...tseslint.configs.recommended[1],
    languageOptions: tsBase.languageOptions,
  },
  // typescript-eslint: TS rules + plugin scoped to .ts files
  {
    files: ["**/*.ts"],
    plugins: tsBase.plugins,
    ...tseslint.configs.recommended[2],
  },
  // eslint recommended + custom rules for our TS source
  {
    files: ["src/**/*.ts"],
    ...js.configs.recommended,
    languageOptions: {
      ...tsBase.languageOptions,
      globals: {
        ...globals.node,
      },
    },
    rules: {
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/no-explicit-any": "off",
    },
  },
  // Relax rules for inline scripts inside .astro files
  {
    files: ["**/*.astro", "**/*.astro/**"],
    rules: {
      "no-var": "off",
      "no-undef": "off",
      "@typescript-eslint/no-unused-expressions": "off",
      "prefer-rest-params": "off",
    },
  },
];
