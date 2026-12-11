/**
 * Quasar runtime for auto-importing
 * components or directives.
 *
 * Warning! This file does NOT get transpiled by Babel
 * but is included into the UI code.
 *
 * @param {Object} component - Vue Component object
 * @param {'components'|'directives'} type - One of 'components' or 'directives'
 * @param {Object} items - Object containing components or directives
 */
export default function qInstall(component, type, items)
{
  const targetComponent = component.__vccOpts ? component.__vccOpts : component;

  const target = targetComponent[type];

  if (!target)
  {
    targetComponent[type] = items;
  }
  else
  {
    for (const i in items)
    {
      if (!target[i])
      {
        target[i] = items[i];
      }
    }
  }
}
