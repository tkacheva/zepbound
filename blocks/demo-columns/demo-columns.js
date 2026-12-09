export default async function decorate(block) {
  const { decorateDemoBlock } = await import('../../scripts/demo-layout.js');
  const { disableDemoSubmissions } = await import('../../scripts/demo-interactions.js');
  decorateDemoBlock(block);
  disableDemoSubmissions(block);
}
