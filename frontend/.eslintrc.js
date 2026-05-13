module.exports = {
  env: {
    es6: true,
    jest: true,
    browser: true,
  },
  extends: ["react-app", "react-app/jest"],
  rules: {
    "no-console": "off",
    "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
  },
};
