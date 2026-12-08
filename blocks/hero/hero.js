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
  const picture = block.querySelector('picture');
  const image = picture?.querySelector('img');
  if (image) image.fetchPriority = 'high';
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

  for (let index = 3; index + 1 < fields.length; index += 2) {
    const label = fields[index];
    const link = fields[index + 1];
    if (link.matches('a') && label.textContent.trim()) {
      link.textContent = label.textContent.trim();
      link.classList.add('button', ctas.children.length === 0 ? 'primary' : 'secondary');
      ctas.append(link);
    }
  }

  if (ctas.children.length) content.append(ctas);

  block.replaceChildren();
  if (picture) block.append(picture);
  block.append(content);
}
