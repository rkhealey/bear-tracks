const expo = require("eslint-config-expo/flat");
const { defineConfig } = require("eslint/config");

module.exports = defineConfig([
  expo,
  // eslint-plugin-react crashes under ESLint 10 when it detects this itself.
  { settings: { react: { version: "19.3" } } },
  { ignores: ["dist/*"] },
]);
