import { decorateBlock, loadBlock } from '../../scripts/aem.js';

export default async function decorate(block) {
  const cols = [...block.firstElementChild.children];
  block.classList.add(`columns-${cols.length}-cols`);

  // setup image columns
  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      const pic = col.querySelector('picture');
      if (pic) {
        const picWrapper = pic.closest('div');
        if (picWrapper && picWrapper.children.length === 1) {
          // picture is only content in column
          picWrapper.classList.add('columns-img-col');
        }
      }
    });
  });

  const eyebrowTextBlocks = [...block.querySelectorAll('.eyebrow-text')];
  eyebrowTextBlocks.forEach(decorateBlock);
  await Promise.all(eyebrowTextBlocks.map(loadBlock));

  if (block.querySelector('.columns-img-col') && block.querySelector('.eyebrow-text.eyebrow')) {
    block.classList.add('columns-story-feature');
  }
}
