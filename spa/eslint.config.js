import js from '@eslint/js';
import prettier from '@vue/eslint-config-prettier/skip-formatting';
import vue from 'eslint-plugin-vue';

export default [
  js.configs.recommended,
  ...vue.configs['flat/essential'],
  prettier,
];
