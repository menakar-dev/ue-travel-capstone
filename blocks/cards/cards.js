import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

function createLocationIcon() {
  const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  icon.setAttribute('viewBox', '0 0 16 16');
  icon.setAttribute('aria-hidden', 'true');
  icon.classList.add('cards-card-location-icon');

  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', 'M8 15s6-5.3 6-9A6 6 0 1 0 2 6c0 3.7 6 9 6 9zm0-6a3 3 0 1 1 0-6 3 3 0 0 1 0 6z');
  path.setAttribute('fill-rule', 'evenodd');
  icon.append(path);

  return icon;
}

function getFieldText(source) {
  return source?.textContent.trim() || '';
}

function decorateCard(row) {
  const cells = [...row.children];
  const imageCell = cells[0];
  const picture = imageCell?.querySelector('picture');
  const image = picture?.querySelector('img');
  const isStructuredCard = cells.length >= 3;
  const contentCell = isStructuredCard ? cells[1] : null;
  const contentSources = [...(contentCell?.querySelectorAll('p') || [])]
    .filter((paragraph) => paragraph.textContent.trim());
  const eyebrowSource = contentSources[0];
  const titleSource = contentSources[1];
  const descriptionSources = contentSources.slice(2);
  const linkCell = isStructuredCard ? cells[2] : null;
  const eyebrow = getFieldText(eyebrowSource);
  const title = getFieldText(titleSource);

  const card = document.createElement('li');
  card.className = 'cards-card';
  moveInstrumentation(row, card);

  const media = document.createElement('div');
  media.className = 'cards-card-image';
  if (imageCell) moveInstrumentation(imageCell, media);
  if (picture) {
    if (image && !image.alt) image.alt = title || eyebrow;
    const optimizedPicture = createOptimizedPicture(
      image?.src || '',
      image?.alt || '',
      false,
      [{ width: '750' }],
    );
    if (image) moveInstrumentation(image, optimizedPicture.querySelector('img'));
    picture.replaceWith(optimizedPicture);
    media.append(optimizedPicture);
  }
  card.append(media);

  const content = document.createElement('div');
  content.className = 'cards-card-content';

  if (isStructuredCard) {
    if (eyebrow) {
      const eyebrowElement = document.createElement('p');
      eyebrowElement.className = 'cards-card-eyebrow';
      eyebrowElement.append(createLocationIcon(), document.createTextNode(eyebrow));
      moveInstrumentation(eyebrowSource, eyebrowElement);
      content.append(eyebrowElement);
    }

    if (title) {
      const titleElement = document.createElement('h3');
      titleElement.className = 'cards-card-title';
      titleElement.textContent = title;
      moveInstrumentation(titleSource, titleElement);
      content.append(titleElement);
    }

    const description = descriptionSources.map(getFieldText).join(' ');
    if (description) {
      const descriptionElement = document.createElement('p');
      descriptionElement.className = 'cards-card-description';
      descriptionElement.textContent = description;
      descriptionSources.forEach((source) => moveInstrumentation(source, descriptionElement));
      content.append(descriptionElement);
    }

    const link = linkCell?.querySelector('a');
    if (link?.getAttribute('href')) {
      link.classList.add('cards-card-link');
      link.setAttribute('aria-label', `Explore ${title || eyebrow || 'destination'}`);
      link.textContent = '→';
      moveInstrumentation(linkCell, link);
      card.append(link);
    }
  } else if (cells[1]) {
    content.classList.add('cards-card-legacy-content');
    moveInstrumentation(cells[1], content);
    while (cells[1].firstChild) content.append(cells[1].firstChild);
  }

  if (content.childElementCount) card.append(content);
  return card;
}

export default function decorate(block) {
  const list = document.createElement('ul');
  [...block.children].forEach((row) => {
    const card = decorateCard(row);
    if (card) list.append(card);
  });
  block.replaceChildren(list);
}
