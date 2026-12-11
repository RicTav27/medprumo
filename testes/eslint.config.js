// ESLint 10 (config plana): scripts do app concatenados por lint.sh
const globals=require('globals');
module.exports=[{
  files:['all.js'],
  languageOptions:{ecmaVersion:2022,sourceType:'script',globals:{...globals.browser}},
  linterOptions:{reportUnusedDisableDirectives:'off'},
  rules:{"no-undef": "error", "no-unused-vars": ["warn", {"vars": "all", "args": "none", "caughtErrors": "none"}], "no-dupe-keys": "error", "no-unreachable": "error", "no-redeclare": "error", "no-self-assign": "error", "no-dupe-else-if": "error", "no-duplicate-case": "error", "no-cond-assign": "warn", "no-constant-condition": "warn", "use-isnan": "error", "valid-typeof": "error", "no-sparse-arrays": "warn", "no-unsafe-negation": "error", "no-compare-neg-zero": "error", "no-loss-of-precision": "warn", "no-useless-escape": "off", "no-restricted-syntax": ["error", {"selector": "Literal[regex.pattern=/\\(\\?<[=!]/]", "message": "Lookbehind ((?<= ou (?<!) faz o Safari < 16.4 recusar o arquivo inteiro: o app não abre"}]}
}];
