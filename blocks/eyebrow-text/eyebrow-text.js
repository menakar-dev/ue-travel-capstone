export default function decorate(block) {
  if (!block.classList.contains('eyebrow')) return;

  block.querySelectorAll('p').forEach((paragraph) => {
    paragraph.classList.add('eyebrow-text-label');
  });
}
