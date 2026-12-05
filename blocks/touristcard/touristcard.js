import { moveInstrumentation } from '../../scripts/scripts.js';

const getCellText = (row, index) => row?.children[index]?.textContent.trim() || '';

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
  const [imageCell, altCell, locationCell, titleCell, linkCell] = [...row.children];
  const picture = imageCell?.querySelector('picture');
  const image = picture?.querySelector('img');
  const alt = getCellText(row, 1);
  const location = getCellText(row, 2);
  const title = getCellText(row, 3);
  const link = linkCell?.querySelector('a');

  if (!picture && !location && !title) return null;

  const card = document.createElement('li');
  card.className = 'touristcard-card';
  moveInstrumentation(row, card);

  const media = document.createElement('div');
  media.className = 'touristcard-image';
  if (picture) {
    if (image) {
      image.alt = alt || title;
      if (altCell) moveInstrumentation(altCell, image);
    }
    if (imageCell) moveInstrumentation(imageCell, picture);
    media.append(picture);
  }
  card.append(media);

  const content = document.createElement('div');
  content.className = 'touristcard-content';

  if (location) {
    const locationLabel = document.createElement('p');
    locationLabel.className = 'touristcard-location';
    locationLabel.append(createLocationIcon(), document.createTextNode(location));
    if (locationCell) moveInstrumentation(locationCell, locationLabel);
    content.append(locationLabel);
  }

  if (title) {
    const destination = document.createElement('h3');
    destination.className = 'touristcard-destination';
    destination.textContent = title;
    if (titleCell) moveInstrumentation(titleCell, destination);
    content.append(destination);
  }

  card.append(content);

  const href = link?.getAttribute('href');
  if (href) {
    const arrow = document.createElement('a');
    arrow.className = 'touristcard-arrow';
    arrow.href = href;
    arrow.setAttribute('aria-label', `Explore ${title || location || 'destination'}`);
    arrow.textContent = '→';
    if (linkCell) moveInstrumentation(linkCell, arrow);
    card.append(arrow);
  }

  return card;
}

export default function decorate(block) {
  const rows = [...block.children];
  const fieldRows = rows.filter((row) => row.children.length === 1);
  const cardRows = rows.filter((row) => row.children.length > 1);
  const header = document.createElement('div');
  header.className = 'touristcard-header';

  const headingRow = fieldRows[0];
  const headingText = getCellText(headingRow, 0);
  if (headingText) {
    const heading = document.createElement('h2');
    heading.className = 'touristcard-title';
    heading.textContent = headingText;
    if (headingRow.firstElementChild) moveInstrumentation(headingRow.firstElementChild, heading);
    header.append(heading);
  }

  const descriptionRow = fieldRows[1];
  const descriptionText = getCellText(descriptionRow, 0);
  if (descriptionText) {
    const description = document.createElement('p');
    description.className = 'touristcard-description';
    description.textContent = descriptionText;
    if (descriptionRow.firstElementChild) {
      moveInstrumentation(descriptionRow.firstElementChild, description);
    }
    header.append(description);
  }

  const list = document.createElement('ul');
  list.className = 'touristcard-list';
  cardRows.forEach((row) => {
    const card = decorateCard(row);
    if (card) list.append(card);
  });

  block.replaceChildren(header, list);
}
