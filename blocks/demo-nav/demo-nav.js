import { bindDemoNavigation } from '../../scripts/demo-interactions.js';

function container(className, tag = 'div') {
  const element = document.createElement(tag);
  element.className = `demo-nav-${className}`;
  return element;
}

function icon(name) {
  const paths = {
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
    globe: '<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20M4 6h16M4 18h16"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>',
    facebook: '<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path d="M13.6 21v-8h2.7l.4-3h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.8c-.3 0-1.4-.1-2.6-.1-2.5 0-4.1 1.5-4.1 4.2V10H7.5v3h2.7v8" fill="#080808" stroke="none"/>',
    youtube: '<rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor" stroke="none"/><path d="m10 9 6 3-6 3Z" fill="#080808" stroke="none"/>',
  };
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', `demo-nav-icon demo-nav-icon-${name}`);
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  svg.innerHTML = paths[name];
  return svg;
}

function decorateGroups(row, target) {
  let content;
  [...row.querySelectorAll('h3, p, ul, ol')]
    .filter((field) => !field.parentElement.closest('p, ul, ol'))
    .forEach((field) => {
      if (field.matches('h3')) {
        const group = container('group', 'details');
        const summary = document.createElement('summary');
        summary.append(field, icon('chevron'));
        content = container('group-content');
        group.append(summary, content);
        target.append(group);
      } else if (content) {
        content.append(field);
      }
    });
}

export default function decorate(block) {
  if (block.querySelector('.demo-nav-chrome')) return;
  const rows = [...block.children];
  const chrome = container('chrome');
  const bar = container('bar');
  const brand = container('brand');
  const toggle = container('toggle', 'button');
  const panel = container('panel', 'dialog');
  const panelHeader = container('panel-header');
  const navigation = container('navigation', 'nav');
  const audiences = container('audiences');
  const consumers = container('consumers');
  const contact = container('contact');
  const footer = container('footer');
  const legal = container('legal');
  const social = container('social');
  const bottom = container('bottom');
  panel.id = `demo-nav-menu-${crypto.randomUUID()}`;
  panel.setAttribute('aria-label', 'Site navigation');
  navigation.setAttribute('aria-label', 'Site navigation');
  toggle.type = 'button';
  toggle.setAttribute('aria-label', 'Open menu');
  toggle.setAttribute('aria-controls', panel.id);
  toggle.setAttribute('aria-expanded', 'false');
  toggle.append(icon('menu'), icon('close'));
  bar.append(brand, toggle);
  chrome.append(bar);
  footer.append(legal, social);
  navigation.append(audiences, consumers, contact, footer, bottom);
  panel.append(panelHeader, navigation);

  rows.forEach((row) => {
    const heading = row.querySelector('h2');
    const image = row.querySelector('img');
    if (!heading && (image || row.querySelector('a[href="/es"], a[href="#replica-main"]'))) {
      row.querySelectorAll('p').forEach((paragraph) => {
        const logo = paragraph.querySelector('img');
        const link = paragraph.querySelector('a[href]');
        if (logo) {
          const type = /zepbound/i.test(logo.alt) ? 'zepbound' : 'lilly';
          const wrapper = container(type);
          wrapper.append(paragraph);
          if (type === 'lilly') wrapper.append(icon('chevron'));
          brand.append(wrapper);
        } else if (link) {
          const isSkip = link.getAttribute('href')?.startsWith('#');
          const wrapper = container(isSkip ? 'skip' : 'language');
          wrapper.append(paragraph);
          if (!isSkip) wrapper.append(icon('globe'));
          chrome.append(wrapper);
        }
      });
    } else if (image && heading) {
      const promo = container('promo');
      const picture = container('promo-image');
      const copy = container('promo-copy');
      picture.append(image.closest('p') || image.closest('picture') || image);
      copy.append(heading);
      promo.append(picture, copy, icon('arrow'));
      navigation.append(promo);
    } else if (heading) {
      const label = heading.textContent.trim().toLowerCase().replace(/\s+/g, '-');
      const audience = container(`audience demo-nav-audience-${label}`);
      audience.append(heading);
      audiences.append(audience);
      if (label === 'consumers') {
        heading.querySelector('a')?.setAttribute('aria-current', 'true');
        decorateGroups(row, consumers);
      } else {
        decorateGroups(row, contact);
      }
    } else {
      row.querySelectorAll('p').forEach((paragraph) => {
        const link = paragraph.querySelector('a[href]');
        const channel = link && Object.entries({
          'www.instagram.com': 'instagram',
          'www.facebook.com': 'facebook',
          'www.youtube.com': 'youtube',
        }).find(([host]) => new URL(link.href).hostname === host)?.[1];
        if (channel) {
          const wrapper = container('social-link');
          wrapper.append(paragraph, icon(channel));
          social.append(wrapper);
        } else {
          legal.append(paragraph);
        }
      });
    }
  });
  block.replaceChildren(chrome, panel);
  bindDemoNavigation(block);
}
