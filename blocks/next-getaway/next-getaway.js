import { moveInstrumentation } from '../../scripts/scripts.js';

function getCell(row) {
  return row?.firstElementChild || null;
}

/**
 * Decorates the authorable fields into a compact getaway banner.
 * @param {Element} block The next getaway block element
 */
export default function decorate(block) {
  const [copyRow, ctaRow, mediaRow] = [...block.children];
  const copyCell = getCell(copyRow);
  const copyFields = [...(copyCell?.querySelectorAll('p') || [])]
    .filter((paragraph) => paragraph.textContent.trim());
  const headingSource = copyFields[0];
  const descriptionSource = copyFields[1];
  const content = document.createElement('div');
  content.className = 'next-getaway-content';

  if (headingSource) {
    const heading = document.createElement('h2');
    heading.className = 'next-getaway-title';
    heading.textContent = headingSource.textContent.trim();
    moveInstrumentation(headingSource, heading);
    content.append(heading);
  }

  if (descriptionSource) {
    descriptionSource.classList.add('next-getaway-description');
    content.append(descriptionSource);
  }

  const ctaCell = getCell(ctaRow);
  const ctaLabel = [...(ctaCell?.querySelectorAll('p') || [])]
    .find((paragraph) => paragraph.textContent.trim() && !paragraph.querySelector('a'));
  const link = ctaCell?.querySelector('a');

  if (link?.getAttribute('href')) {
    link.classList.add('button', 'primary', 'next-getaway-cta');
    if (ctaLabel) {
      const label = document.createElement('span');
      label.textContent = ctaLabel.textContent.trim();
      moveInstrumentation(ctaLabel, label);
      link.replaceChildren(label);
    }
    content.append(link);
  }

  const picture = getCell(mediaRow)?.querySelector('picture');
  const image = picture?.querySelector('img');
  if (image && !image.alt) image.alt = headingSource?.textContent.trim() || 'Travel destination';

  block.replaceChildren();
  if (picture) block.append(picture);
  block.append(content);
}
