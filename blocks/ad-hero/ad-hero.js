/**
 * Ad hero: the first screen for visitors who clicked an ad, built like the site's own hero
 * (full-bleed picture, navy copy card on the left). Authored as two rows:
 * 1) the picture (optionally a second, phone-width picture), then optionally a caption line
 * (for example "Actor portrayal."),
 * 2) one cell: a paragraph with the two logo images (optional), then eyebrow, heading, body,
 * CTA, safety line and small print, in that order. The block only arranges them.
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const [mediaRow, copyRow] = [...block.children];
  const plainLabel = block.classList.contains('label');
  const wrapParagraph = (paragraph, className) => {
    const wrapper = document.createElement('div');
    wrapper.className = className;
    paragraph.replaceWith(wrapper);
    wrapper.append(paragraph);
    return wrapper;
  };
  const moveImage = (image, className) => {
    const picture = image.closest('picture') || image;
    const paragraph = picture.closest('p');
    const content = paragraph?.querySelectorAll('img').length === 1 ? paragraph : picture;
    const wrapper = document.createElement('div');
    wrapper.className = className;
    wrapper.append(content);
    return wrapper;
  };

  const media = document.createElement('div');
  media.className = 'ad-hero-media';
  const [img, mobileImg] = [...(mediaRow?.querySelectorAll('img') || [])];
  if (img) {
    img.loading = 'eager';
    media.append(moveImage(img, 'ad-hero-image ad-hero-desktop-image'));
    if (mobileImg) {
      mobileImg.loading = 'eager';
      media.classList.add('ad-hero-responsive');
      media.append(moveImage(mobileImg, 'ad-hero-image ad-hero-mobile-image'));
    }
  }
  [...(mediaRow?.querySelectorAll('p') || [])].forEach((paragraph) => {
    if (paragraph.textContent.trim()) media.append(wrapParagraph(paragraph, 'ad-hero-caption'));
  });

  const copy = document.createElement('div');
  copy.className = 'ad-hero-copy';
  const cell = copyRow?.firstElementChild;
  if (cell) copy.append(...cell.children);

  const logos = [...copy.querySelectorAll(':scope > p')]
    .filter((p) => p.querySelector('img') && !p.textContent.trim())
    .flatMap((p) => [...p.querySelectorAll('img')]);
  const brand = document.createElement('div');
  brand.className = 'ad-hero-brand';
  logos.forEach((logo) => brand.append(moveImage(logo, 'ad-hero-logo')));
  if (logos.length && !plainLabel) copy.prepend(brand);

  const paragraphs = [...copy.querySelectorAll(':scope > p')];
  if (paragraphs.length) wrapParagraph(paragraphs[0], 'ad-hero-eyebrow');
  if (paragraphs[1] && !paragraphs[1].querySelector('a.button')) {
    wrapParagraph(paragraphs[1], 'ad-hero-description');
  }
  paragraphs.filter((paragraph) => paragraph.querySelector('a.button'))
    .forEach((paragraph) => wrapParagraph(paragraph, 'ad-hero-cta'));
  if (block.classList.contains('shaq-osa')) {
    paragraphs.filter((paragraph) => paragraph.querySelector('a[href$="/risk"]'))
      .forEach((paragraph) => wrapParagraph(paragraph, 'ad-hero-safety'));
  }
  const last = paragraphs[paragraphs.length - 1];
  if (paragraphs.length > 1 && !last.querySelector('a.button')) {
    const footnote = wrapParagraph(last, 'ad-hero-disclaimer');
    if (last.querySelector('br')) footnote.classList.add('ad-hero-footnote');
  }

  block.replaceChildren(media, ...(logos.length && plainLabel ? [brand] : []), copy);
}
