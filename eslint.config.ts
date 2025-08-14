import tseslint from "typescript-eslint";
import globals from "globals";
import eslint from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier";
import vuePlugins from "eslint-plugin-vue";
export default tseslint.config(
  {
    ignores: ["dist", "node_modules", "**/*.d.ts"],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["src/**/*.{ts,tsx,js,jsx,vue}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.browser,
      },
    },
  },
  {
    files: ["scripts/**/*.{ts}", "build/**/*.{ts}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.node,
      },
    },
  },
  eslintConfigPrettier,
  {
    plugins: {
      vue: vuePlugins,
    },
    rules: {
      "vue/require-default-prop": "off",
      "vue/multi-word-component-names": "off",
      "vue/attribute-hyphenation": "off",
      "vue/no-v-html": "off",
      "vue/max-attributes-per-line": [
        "warn",
        { singleline: { max: 5 }, multiline: { max: 1 } },
      ],
      indent: [
        "warn",
        2,
        {
          SwitchCase: 1,
          ignoredNodes: ["ConditionalExpression"],
        },
      ],
      "linebreak-style": ["warn", "unix"],
      quotes: ["warn", "single"],
      semi: ["warn", "always"],
      "no-tabs": ["warn"],
      camelcase: ["warn", { properties: "never", ignoreDestructuring: true }],
      "space-before-function-paren": ["warn", "always"],
      "vue/html-self-closing": "off",
      "comma-dangle": "off",
      "operator-linebreak": ["warn", "before", { overrides: { "=": "after" } }],
      "@typescript-eslint/dot-notation": "off",
      "@typescript-eslint/no-var-requires": "off",
      "@typescript-eslint/no-non-null-assertion": "off", // 禁止非空断言
      "vue/v-on-event-hyphenation": "off", // on event 事件驼峰
      "vue/singleline-html-element-content-newline": "off",
      "vue/require-prop-types": "off", // 禁止props类型未定义提示
      "block-spacing": ["error", "always"], // 该规则强制在左花括号和同一行上的下一个token 之间有一致的空格。该规则同样强制右花括号和在同一行的前一个token 之间有一致的空格
      "brace-style": ["warn", "1tbs", { allowSingleLine: true }],
      "no-trailing-spaces": ["error", { skipBlankLines: true }], // 一行结束后面有空格就发出警告
      "spaced-comment": ["warn"], // 注释风格要不要有空格什么的
      "space-before-blocks": ["warn"], // if function等的大括号之前需要有空格
      "space-infix-ops": ["warn"],
      "no-irregular-whitespace": ["warn"], // 不规则的空白不允许
      "array-bracket-spacing": ["warn", "never"],
      "object-curly-spacing": ["warn", "always"],
      "max-len": [
        "warn",
        {
          code: 120,
          ignoreComments: true,
          ignoreUrls: true,
          ignoreStrings: true,
          ignoreTemplateLiterals: true,
          ignoreRegExpLiterals: true,
          ignorePattern: 'd="([\\s\\S]*?)"',
        },
      ],
      "no-unexpected-multiline": "warn", // 为了保证两行不相关的代码不会意外的被当做一行代码来解析
      "no-multi-str": "warn", // 字符串不分行书写
      "no-multi-spaces": "warn", // 保证了在逻辑表达式、条件表达式、申明语句、数组元素、对象属性、sequences、函数参数中不使用超过一个的空白符。
      "no-multiple-empty-lines": ["warn", { max: 2, maxEOF: 1 }], // 空行最多不能超过2行
      "no-mixed-spaces-and-tabs": "warn", // 禁止混用tab和空格
      "no-extra-semi": "warn", // 禁止多余的冒号
      "no-extra-boolean-cast": "warn", // 禁止不必要的bool转换
      "no-empty": "warn", // 禁止空代码块
      "no-empty-character-class": "warn", // 正则表达式中的[]内容不能为空
      "no-eval": "warn", // 禁止使用eval
      "no-dupe-keys": "warn", // 在创建对象字面量时不允许键重复 {a:1,a:1}
      "no-dupe-args": "warn", // 函数参数不能重复
      "no-duplicate-case": "warn", // switch中的case标签不能重复
      "no-const-assign": "warn", // 禁止修改const声明的变量
      "no-cond-assign": "off", // 禁止在条件表达式中使用赋值语句
      "no-constant-condition": "off", // 禁止在条件中使用常量表达式 if(true) if(1)
      "@typescript-eslint/no-inferrable-types": "off", // 禁止定义不必要的类型
      "no-extra-parens": "off", // 禁止不必要的括号(有时候在as的转换时也会提示, 所以屏蔽)
      "no-mixed-operators": [
        "warn",
        {
          groups: [
            // ["+", "-", "*", "/", "%", "**"],
            ["&", "|", "^", "~", "<<", ">>", ">>>"],
            ["==", "!=", "===", "!==", ">", ">=", "<", "<="],
            ["&&", "||"],
            ["in", "instanceof"],
          ],
          allowSamePrecedence: true,
        },
      ],
      "@typescript-eslint/no-this-alias": "off", // 禁止this别名
      "@typescript-eslint/no-empty-function": [
        "warn",
        { allow: ["arrowFunctions"] },
      ], // 禁止空函数
      "no-dupe-class-members": "off", // 禁止类中出现重复的声明
      "no-plusplus": "off", // 禁止使用++，--
      "no-multi-assign": "off", // 禁止连等赋值
      "@typescript-eslint/no-unused-vars": "error", // 禁止未使用过的变量
      "func-call-spacing": "off", // Fix for 'defineEmits'
      "no-param-reassign": "off", // 禁止对函数参数再赋值
      "quote-props": ["error", "as-needed"], // 不允许在非严格要求的对象字面属性名称周围加上引号
      "no-return-await": "error", // 禁止不必要的return await
      "no-restricted-imports": [
        "warn",
        {
          paths: [
            {
              name: "vue",
              importNames: ["defineEmits", "defineProps", "defineExpose"],
              message: "这个函数不需要手动引入，会自动注入到组件中",
            },
            {
              name: "vue",
              importNames: ["provide", "inject"],
              message: "尽量不要在组件中使用provide和inject，不利于查找和维护",
            },
          ],
        },
      ], // 禁止引入不知道的模块
      "no-unneeded-ternary": "error",
      "padded-blocks": ["error", "never"],
      "space-in-parens": ["error", "never"],
    },
  },
);
