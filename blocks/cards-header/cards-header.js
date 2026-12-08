import { moveInstrumentation } from '../../scripts/scripts.js';

/**
 * Decorates the authorable heading and description for a cards section.
 * @param {Element} block The cards header block
 */
export default function decorate(block) {
  const rows = [...block.children];
  const headingSource = rows[0]?.querySelector('p');
  const descriptionSource = rows[1]?.querySelector('p');
  const content = document.createElement('div');
  content.className = 'cards-header-content';

  if (headingSource?.textContent.trim()) {
    const heading = document.createElement('h2');
    heading.className = 'cards-header-title';
    heading.textContent = headingSource.textContent.trim();
    moveInstrumentation(headingSource, heading);
    content.append(heading);
  }

  if (descriptionSource?.textContent.trim()) {
    const description = document.createElement('p');
    description.className = 'cards-header-description';
    description.textContent = descriptionSource.textContent.trim();
    moveInstrumentation(descriptionSource, description);
    content.append(description);
  }

  block.replaceChildren(content);
}
