// @ts-ignore
import tencentEslintConfig from '@tencent/eslint-config-tencent/flat';
import vuePlugins from 'eslint-plugin-vue';
import vueParser from 'vue-eslint-parser';
import tseslint from 'typescript-eslint';
import ImportPlugin from 'eslint-plugin-import';
import type { TSESLint } from '@typescript-eslint/utils';
import stylistic from '@stylistic/eslint-plugin';

const tencentConfig = tencentEslintConfig({
  tsconfigRootDir: __dirname,
  project: ['./tsconfig.json', './tsconfig.node.json', './tsconfig.app.json'],
});

const rules = tencentConfig
  .flatMap((item: TSESLint.SharedConfigurationSettings) => item.rules ?? [])
  .reduce((acc: any, cur: any) => {
    Object.assign(acc, cur);
    return acc;
  }, {});

export default [
  ...tencentConfig,
  ...vuePlugins.configs['flat/recommended'],
  stylistic.configs.recommended,
  {
    files: ['**/*.vue'],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tseslint.parser,
        project: ['./tsconfig.json', './tsconfig.app.json'],
        extraFileExtensions: ['.vue'],
      },
    },
    plugins: {
      import: ImportPlugin,
    },
    rules: {
      ...rules,
    },
  },
  stylistic.configs.customize({
    indent: 2,
    semi: true,
    braceStyle: '1tbs',
  }),
  {
    files: ['**/*.cts'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: ['./tsconfig.json', './tsconfig.node.json'],
      },
    },
    plugins: {
      import: ImportPlugin,
    },
    rules: {
      ...rules,
    },
  },
];
