import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

function getContentElements(parent) {
  return [...parent.children].flatMap((element) => {
    if (element.matches('picture') || element.querySelector('picture')) return [];
    if (element.matches('a')) return [element];
    if (element.children.length) return getContentElements(element);
    return element.textContent.trim() ? [element] : [];
  });
}

function createTextElement(tagName, className, source) {
  if (!source) return null;

  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = source.textContent.trim();
  return element;
}

/**
 * Decorates the authored hero fields into the visual banner.
 * @param {Element} block The hero block element
 */
export default function decorate(block) {
  let picture = block.querySelector('picture');
  const image = picture?.querySelector('img');
  if (picture && image?.src) {
    const optimizedPicture = createOptimizedPicture(
      image.src,
      image.alt,
      true,
      [
        { media: '(min-width: 1200px)', width: '1600' },
        { media: '(min-width: 600px)', width: '1000' },
        { width: '750' },
      ],
    );
    moveInstrumentation(picture, optimizedPicture);
    moveInstrumentation(image, optimizedPicture.querySelector('img'));
    optimizedPicture.querySelector('img').fetchPriority = 'high';
    picture.replaceWith(optimizedPicture);
    picture = optimizedPicture;
  }
  const fields = getContentElements(block);
  if (!fields.length) return;

  const content = document.createElement('div');
  content.className = 'hero-content';

  const eyebrow = createTextElement('p', 'hero-eyebrow', fields[0]);
  const heading = createTextElement('h1', 'hero-title', fields[1]);
  const description = createTextElement('p', 'hero-description', fields[2]);

  if (eyebrow) content.append(eyebrow);
  if (heading) content.append(heading);
  if (description) content.append(description);

  const ctas = document.createElement('div');
  ctas.className = 'hero-ctas';

  fields.forEach((field, index) => {
    if (!field.matches('a')) return;

    const label = fields[index - 1];
    if (!label?.textContent.trim()) return;

    const authoredStyle = fields[index + 1]?.textContent.trim().toLowerCase();
    const fallbackStyle = ctas.children.length === 0 ? 'primary' : 'secondary';
    const style = ['primary', 'secondary', 'tertiary'].includes(authoredStyle)
      ? authoredStyle
      : fallbackStyle;

    field.textContent = label.textContent.trim();
    field.classList.add('button', style);
    ctas.append(field);
  });

  if (ctas.children.length) content.append(ctas);

  block.replaceChildren();
  if (picture) block.append(picture);
  block.append(content);
}
