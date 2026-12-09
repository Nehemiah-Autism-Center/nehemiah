import { SCHEMA_VERSION, STORAGE_KEY } from '@/features/brand-design-lab/lib/state';
import { CSS_VAR_NAMES, TOKEN_VALUE } from '@/features/brand-design-lab/lib/tokens';

/**
 * Applies the saved palette before first paint, so a reload does not flash the original colours.
 * Runs only when the lab is enabled (the layout does not render it otherwise). Only allow-listed
 * variable names with validated colour values are written; anything else in storage is ignored.
 */
const SCRIPT = `(function(){try{var s=JSON.parse(localStorage.getItem(${JSON.stringify(
  STORAGE_KEY,
)}));if(!s||s.version!==${SCHEMA_VERSION}||!s.vars)return;var n=${JSON.stringify(
  CSS_VAR_NAMES,
)},v=${TOKEN_VALUE.toString()},r=document.documentElement.style;for(var k in s.vars){if(n.indexOf(k)>-1&&typeof s.vars[k]==='string'&&v.test(s.vars[k]))r.setProperty(k,s.vars[k])}}catch(e){}})();`;

export function BrandLabBootScript() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
