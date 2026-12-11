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

  const media = document.createElement('div');
  media.className = 'ad-hero-media';
  const [img, mobileImg] = [...(mediaRow?.querySelectorAll('img') || [])];
  if (img) {
    img.loading = 'eager';
    if (mobileImg) {
      // a second picture is the phone-width version (swapped in below 900px)
      const picture = document.createElement('picture');
      const source = document.createElement('source');
      source.media = '(width < 900px)';
      source.srcset = mobileImg.currentSrc || mobileImg.src;
      picture.append(source, img);
      media.append(picture);
    } else {
      media.append(img);
    }
  }
  const caption = [...(mediaRow?.querySelectorAll('p') || [])].find((p) => !p.querySelector('img') && p.textContent.trim());
  if (caption) {
    caption.className = 'ad-hero-caption';
    media.append(caption);
  }

  const copy = document.createElement('div');
  copy.className = 'ad-hero-copy';
  const cell = copyRow?.firstElementChild;
  if (cell) copy.append(...cell.children);

  const brand = [...copy.querySelectorAll(':scope > p')].find((p) => p.querySelector('img') && !p.textContent.trim());
  if (brand) brand.classList.add('ad-hero-brand');

  const paragraphs = [...copy.querySelectorAll(':scope > p')].filter((p) => p !== brand);
  if (paragraphs.length) paragraphs[0].classList.add('ad-hero-eyebrow');
  if (paragraphs.length > 1) {
    const last = paragraphs[paragraphs.length - 1];
    last.classList.add('ad-hero-disclaimer');
    // a footnote with line breaks reads as small print
    if (last.querySelector('br')) last.classList.add('ad-hero-footnote');
  }

  block.replaceChildren(media, copy);
}
