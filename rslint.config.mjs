import { defineConfig, globalIgnores, globals, importPlugin, js, nodePlugin, promisePlugin, unicornPlugin } from '@rslint/core';
import stylistic from '@stylistic/eslint-plugin';
import perfectionist from 'eslint-plugin-perfectionist';
import simpleImportSort from 'eslint-plugin-simple-import-sort';

export default defineConfig([
  globalIgnores(['**/dist/**', '**/.quasar/**', './templates']),

  js.configs.recommended,

  {
    languageOptions:
      {
        ecmaVersion: 'latest',
        sourceType: 'module',
        globals:
          {
            ...globals.browser,
            ...globals.node, // SSR, Electron, config files
            Capacitor: 'readonly',
            browser: 'readonly', // BEX related
            chrome: 'readonly', // BEX related
            cordova: 'readonly',
            ga: 'readonly', // Google Analytics
            process: 'readonly' // process.env.*
          },
      },
  },
  importPlugin.configs.recommended,
  nodePlugin.configs.recommendedModule,
  promisePlugin.configs.recommended,
  unicornPlugin.configs.recommended,

  {
    plugins:
      {
        '@sstylistic': stylistic,
        perfectionist,
        'simple-import-sort': simpleImportSort,
      },
    // add your custom rules here
    rules:
    {
      '@stylistic/array-bracket-spacing': ['error', 'never'],
      '@stylistic/array-element-newline': ['error', 'consistent'],
      '@stylistic/curly-newline': ['error', 'always'],
      '@stylistic/max-statements-per-line': ['error', { max: 1 }],
      '@stylistic/no-confusing-arrow': 'error',
      '@stylistic/object-curly-newline': [
        'error',
        {
          ObjectExpression:
            {
              multiline: true,
              minProperties: 2,
              consistent: true
            },
          ObjectPattern: { multiline: true },
          ImportDeclaration: { multiline: true },
          ExportDeclaration: {
            multiline: true,
            minProperties: 3
          }
        }
      ],
      '@stylistic/object-curly-spacing': ['error', 'always'],
      '@stylistic/object-property-newline': [
        'error',
        { allowAllPropertiesOnSameLine: false }
      ],

      '@stylistic/arrow-spacing': ['error', {
        before: true,
        after: true
      }],
      '@stylistic/block-spacing': ['error', 'always'],
      '@stylistic/brace-style': ['error', 'allman'],
      '@stylistic/comma-dangle': [
        'error',
        {
          arrays: 'only-multiline',
          exports: 'never',
          functions: 'never',
          imports: 'only-multiline',
          objects: 'only-multiline'
        }
      ],
      '@stylistic/comma-spacing': ['error', {
        before: false,
        after: true
      }],
      '@stylistic/comma-style': ['error', 'last'],
      '@stylistic/computed-property-spacing': ['error', 'never', { enforceForClassMembers: true }],
      '@stylistic/dot-location': ['error', 'property'],
      '@stylistic/eol-last': 'error',
      '@stylistic/function-call-spacing': ['error', 'never'],
      '@stylistic/generator-star-spacing': ['error', {
        before: true,
        after: true
      }],
      '@stylistic/indent': ['error', 2, {
        SwitchCase: 1,
        VariableDeclarator: 1,
        outerIIFEBody: 1,
        MemberExpression: 1,
        FunctionDeclaration:
          {
            parameters: 1,
            body: 1
          },
        FunctionExpression:
          {
            parameters: 1,
            body: 1
          },
        CallExpression: { arguments: 1 },
        ArrayExpression: 1,
        ObjectExpression: 1,
        ImportDeclaration: 1,
        flatTernaryExpressions: false,
        ignoreComments: false,
        ignoredNodes: [
          'TemplateLiteral *',
          'JSXElement',
          'JSXElement > *',
          'JSXAttribute',
          'JSXIdentifier',
          'JSXNamespacedName',
          'JSXMemberExpression',
          'JSXSpreadAttribute',
          'JSXExpressionContainer',
          'JSXOpeningElement',
          'JSXClosingElement',
          'JSXFragment',
          'JSXOpeningFragment',
          'JSXClosingFragment',
          'JSXText',
          'JSXEmptyExpression',
          'JSXSpreadChild'
        ],
        offsetTernaryExpressions: true,
      }],
      '@stylistic/key-spacing': ['error', {
        beforeColon: false,
        afterColon: true
      }],
      '@stylistic/keyword-spacing': ['error', {
        before: true,
        after: true
      }],
      //'@stylistic/list-style': 'off',
      '@stylistic/lines-between-class-members': ['error', 'always', { exceptAfterSingleLine: true }],
      '@stylistic/multiline-ternary': ['error', 'always-multiline'],
      '@stylistic/new-parens': 'error',
      '@stylistic/no-extra-parens': ['error', 'functions'],
      '@stylistic/no-extra-semi': 'error',
      '@stylistic/no-floating-decimal': 'error',
      '@stylistic/no-mixed-operators': ['error', {
        groups: [
          ['==', '!=', '===', '!==', '>', '>=', '<', '<='],
          ['&&', '||'],
          ['in', 'instanceof'],
        ],
        allowSamePrecedence: true,
      }],
      '@stylistic/no-mixed-spaces-and-tabs': 'error',
      '@stylistic/no-multi-spaces': ['error', { ignoreEOLComments: true }],
      '@stylistic/no-multiple-empty-lines': ['error', {
        max: 1,
        maxBOF: 0,
        maxEOF: 0
      }],
      '@stylistic/no-tabs': 'error',
      '@stylistic/no-trailing-spaces': 'error',
      '@stylistic/no-whitespace-before-property': 'error',
      '@stylistic/operator-linebreak': ['error', 'after', {
        overrides: {
          '?': 'before',
          ':': 'before',
          '|>': 'before'
        }
      }],
      '@stylistic/padded-blocks': ['error', {
        blocks: 'never',
        switches: 'never',
        classes: 'never'
      }],
      '@stylistic/quote-props': ['error', 'as-needed'],
      '@stylistic/quotes': [
        'error',
        'single',
        {
          allowTemplateLiterals: 'always',
          avoidEscape: true
        }
      ],
      '@stylistic/rest-spread-spacing': ['error', 'never'],
      '@stylistic/semi': ['error', 'always'],
      '@stylistic/semi-spacing': ['error', {
        before: false,
        after: true
      }],
      '@stylistic/space-before-blocks': ['error', 'always'],
      '@stylistic/space-before-function-paren': ['error', {
        anonymous: 'never',
        asyncArrow: 'always',
        named: 'never'
      }],
      '@stylistic/space-in-parens': ['error', 'never'],
      '@stylistic/space-infix-ops': 'error',
      '@stylistic/space-unary-ops': ['error', {
        words: true,
        nonwords: false
      }],
      '@stylistic/spaced-comment': 'off',
      '@stylistic/template-curly-spacing': ['error', 'never'],
      '@stylistic/template-tag-spacing': ['error', 'never'],
      '@stylistic/wrap-iife': ['error', 'any', { functionPrototypeMethods: true }],
      '@stylistic/yield-star-spacing': ['error', 'both'],

      'block-scoped-var': 'error',
      curly: ['error', 'all'],
      'default-param-last': ['error'],
      'dot-notation': 'error',
      'func-names': ['error', 'as-needed'],
      'func-style': ['error', 'declaration', { allowArrowFunctions: true }],
      'getter-return': 'error',
      'grouped-accessor-pairs': ['error', 'getBeforeSet'],

      'import/default': 'error',
      'import/export': 'error',
      'import/extensions': 'off',
      'import/first': 'error',
      'import/named': 'error',
      'import/namespace': 'error',
      'import/newline-after-import': 'error',
      'import/no-duplicates': 'error',
      'import/no-unresolved': 'error',

      'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
      'no-constant-binary-expression': 'error',
      'no-constructor-return': 'error',
      // allow debugger during development only
      'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'off',
      'no-dupe-else-if': 'error',
      'no-lonely-if': 'error',
      'no-loop-func': 'error',
      'no-negated-in-lhs': 'error',
      'no-new-native-nonconstructor': 'error',
      'no-promise-executor-return': 'error',
      'no-setter-return': 'error',
      'no-shadow': 'error',
      'no-spaced-func': 'error',
      'no-unsafe-optional-chaining': ['error', { disallowArithmeticOperators: true }],
      'no-useless-concat': 'error',
      'no-var': ['error'],
      'nonblock-statement-body-position': ['error', 'beside'],
      'one-var': [
        'error',
        {
          initialized: 'never',
          uninitialized: 'always'
        }
      ],
      'perfectionist/sort-array-includes': ['error',
        {
          ignoreCase: true,
          order: 'asc',
          type: 'alphabetical',
        },
      ],
      'perfectionist/sort-switch-case': ['error',
        {
          ignoreCase: true,
          order: 'asc',
          type: 'alphabetical',
        },
      ],
      'perfectionist/sort-variable-declarations': ['error',
        {
          ignoreCase: true,
          order: 'asc',
          type: 'alphabetical',
        },
      ],
      'promise/param-names': ['error', {
        resolvePattern: '^_?resolved?$'
      }],
      radix: 'error',
      'require-atomic-updates': 'error',

      'require-await': 'error',
      'require-yield': 'error',
      /// semi: ['error', 'always'],
      'semi-style': ['error', 'last'],
      'simple-import-sort/exports': 'error',
      // 'import/no-extraneous-dependencies': 'error',
      'simple-import-sort/imports': 'error',
      'vars-on-top': 'error',

      'node/no-unpublished-import': 'off',

      'unicorn/no-for-each': 'off',
      'unicorn/catch-error-name': 'off',
      'unicorn/no-negated-condition': 'off',
      'unicorn/no-array-callback-reference': 'off',
      'unicorn/no-null': 'off',
      'unicorn/no-this-outside-of-class': 'off',
    },
  },
]);
