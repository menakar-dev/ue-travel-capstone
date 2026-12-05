import { moveInstrumentation } from '../../scripts/scripts.js';

const getCell = (row) => row?.firstElementChild || null;

function createLocationIcon() {
  const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  icon.setAttribute('viewBox', '0 0 16 16');
  icon.setAttribute('aria-hidden', 'true');
  icon.classList.add('touristcard-location-icon');

  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', 'M8 15s6-5.3 6-9A6 6 0 1 0 2 6c0 3.7 6 9 6 9zm0-6a3 3 0 1 1 0-6 3 3 0 0 1 0 6z');
  path.setAttribute('fill-rule', 'evenodd');
  icon.append(path);

  return icon;
}

function decorateCard(row) {
  const cell = getCell(row);
  const picture = cell?.querySelector('picture');
  const image = picture?.querySelector('img');
  const paragraphs = [...(cell?.querySelectorAll('p') || [])]
    .filter((paragraph) => paragraph.textContent.trim() && !paragraph.querySelector('a'));
  const locationLabel = paragraphs[0];
  const destinationLabel = paragraphs[1];
  const location = locationLabel?.textContent.trim() || '';
  const title = destinationLabel?.textContent.trim() || '';
  const link = cell?.querySelector('a');

  if (!picture && !location && !title) return null;

  const card = document.createElement('li');
  card.className = 'touristcard-card';
  if (row) moveInstrumentation(row, card);

  const media = document.createElement('div');
  media.className = 'touristcard-image';
  if (picture) {
    if (image && !image.alt) image.alt = title;
    media.append(picture);
  }
  card.append(media);

  const content = document.createElement('div');
  content.className = 'touristcard-content';

  if (locationLabel) {
    locationLabel.classList.add('touristcard-location');
    locationLabel.prepend(createLocationIcon());
    content.append(locationLabel);
  }

  if (destinationLabel) {
    const destination = document.createElement('h3');
    destination.className = 'touristcard-destination';
    destination.textContent = title;
    moveInstrumentation(destinationLabel, destination);
    destinationLabel.replaceWith(destination);
    content.append(destination);
  }

  card.append(content);

  if (link?.getAttribute('href')) {
    link.classList.add('touristcard-arrow');
    link.setAttribute('aria-label', `Explore ${title || location || 'destination'}`);
    link.textContent = '→';
    card.append(link);
  }

  return card;
}

export default function decorate(block) {
  const rows = [...block.children];
  const headerCell = getCell(rows[0]);
  const headerParagraphs = [...(headerCell?.querySelectorAll('p') || [])]
    .filter((paragraph) => paragraph.textContent.trim());
  const header = document.createElement('div');
  header.className = 'touristcard-header';

  const headingSource = headerParagraphs[0];
  if (headingSource) {
    const heading = document.createElement('h2');
    heading.className = 'touristcard-title';
    heading.textContent = headingSource.textContent.trim();
    moveInstrumentation(headingSource, heading);
    headingSource.replaceWith(heading);
    header.append(heading);
  }

  const descriptionSource = headerParagraphs[1];
  if (descriptionSource) {
    descriptionSource.classList.add('touristcard-description');
    header.append(descriptionSource);
  }

  const list = document.createElement('ul');
  list.className = 'touristcard-list';
  rows.slice(1, 4).forEach((row) => {
    const card = decorateCard(row);
    if (card) list.append(card);
  });

  block.replaceChildren(header, list);
}
