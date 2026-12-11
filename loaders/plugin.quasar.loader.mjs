import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function getVueRules(compiler)
{
  const rules = compiler.options.module.rules;

  // Naive approach without RuleSet or RuleSetCompiler
  return rules.map((rule, index) => (
    rule.test && rule.test.toString().includes('vue')
      ? {
          index,
          rule: { ...rule }
        }
      : null
  )).filter(v => v);
}

export default class QuasarLoaderPlugin
{
  constructor(options)
  {
    this.options = options || {};
  }

  apply(compiler)
  {
    const vueRules = getVueRules(compiler);

    if (vueRules.length === 0)
    {
      throw new Error(
        `[QuasarLoaderPlugin Error] No matching rule for vue-loader found.\n` +
        `Make sure there is at least one root-level rule that uses vue-loader and QuasarLoaderPlugin is applied after VueLoaderPlugin.`
      );
    }

    vueRules.forEach(this.updateVueRule.bind(this));

    const rules = [...compiler.options.module.rules];
    vueRules.forEach(({ rule, index }) =>
    {
      rules[index] = rule;
    });
    compiler.options.module.rules = rules;
  }

  updateVueRule({ rule })
  {
    rule.oneOf = [
      {
        resourceQuery: '?',
        use: rule.use
      },
      {
        use: [
          {
            loader: path.resolve(__dirname, 'quasar.loader.mjs'),
            options:
            {
              attrsMatch: this.options.attrsMatch || [],
              match: this.options.match || [],
              registerStylesSSR: this.options.registerStylesSSR || false
            }
          },
          ...rule.use
        ]
      },
    ];
    delete rule.use;
  }
}
