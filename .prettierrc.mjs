/**
 * @see https://prettier.io/docs/configuration
 * @type {import("prettier").Config}
*/
export default {
  trailingComma: "none",
  tabWidth: 2,
  useTabs: true,
  singleQuote: false,
  jsxSingleQuote: true,
  semi: true,
  arrowParens: "avoid",
  printWidth: 100,
  importOrderParserPlugins: [
    "typescript",
    "decorators-legacy"
  ],
  importOrder: ["<THIRD_PARTY_MODULES>", "^@/(.*)$", "^../(.*)", "^./(.*)"],
  plugins: ["@trivago/prettier-plugin-sort-imports"]
}
