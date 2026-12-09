import { moveInstrumentation } from '../../scripts/scripts.js';

const headingLevels = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']);
const variants = new Set(['text-align-center', 'decorative-divider-heading']);

function getFieldText(row) {
  return row?.querySelector('p')?.textContent.trim()
    || row?.textContent.trim()
    || '';
}

/**
 * Renders the authored heading and applies its selected style variant.
 * @param {Element} block The styled title block element
 */
export default function decorate(block) {
  const rows = [...block.children];
  const headingSource = rows[0]?.querySelector('p') || rows[0];
  const headingText = getFieldText(rows[0]);
  if (!headingText) {
    block.replaceChildren();
    return;
  }

  const requestedLevel = getFieldText(rows[1]).toLowerCase();
  const level = headingLevels.has(requestedLevel) ? requestedLevel : 'h2';
  const variant = getFieldText(rows[2]).toLowerCase();
  const heading = document.createElement(level);
  heading.className = 'styled-title-heading';
  heading.textContent = headingText;

  if (variants.has(variant)) heading.classList.add(variant);
  if (headingSource) moveInstrumentation(headingSource, heading);

  block.replaceChildren(heading);
}
