import { getMetadata } from './aem.js';
import { loadFragment } from '../blocks/fragment/fragment.js';

export default async function decorateDemoChrome(block, part) {
  const fragment = await loadFragment(getMetadata(part) || `/demo-${part}`);
  if (!fragment) throw new Error(`Demo ${part} content could not be loaded.`);
  block.replaceChildren(...fragment.children);
}
