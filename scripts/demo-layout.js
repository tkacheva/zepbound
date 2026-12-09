import layouts from './demo-templates.js';

const editable = 'h1,h2,h3,h4,h5,h6,p,ul,ol,pre,blockquote,picture';

function fields(container) {
  return [...container.querySelectorAll(editable)].filter((element) => {
    const parent = element.parentElement.closest(editable);
    return !parent || !container.contains(parent);
  });
}

function role(element) {
  if (element.matches('picture') || (element.querySelector('img') && !element.textContent.trim())) {
    return 'media';
  }
  if (element.matches('h1,h2,h3,h4,h5,h6')) return 'heading';
  if (element.matches('ul,ol')) return 'list';
  const link = element.querySelector('a');
  if (link && element.textContent.trim() === link.textContent.trim()
    && (link.matches('.button') || element.querySelector('strong,em'))) return 'cta';
  return element.tagName.toLowerCase();
}

function fill(markup, authored) {
  const template = document.createElement('template');
  template.innerHTML = markup;
  const available = [...authored];
  template.content.querySelectorAll('[data-demo-slot]').forEach((slot) => {
    const index = available.findIndex((element) => role(element) === slot.dataset.demoSlot);
    if (index >= 0) {
      slot.append(available.splice(index, 1)[0]);
    } else {
      slot.remove();
    }
  });
  return { fragment: template.content, remaining: available };
}

function finish(root) {
  root.querySelectorAll('.demo-media').forEach((media) => {
    if (media.closest('.replica-hero') && media.parentElement.classList.contains('replica-hero')) {
      media.classList.add('demo-hero-media');
    }
    if (media.classList.contains('replica-card-picture-photo')) {
      media.querySelectorAll('source[media]').forEach((source) => {
        source.media = source.media.replace(/min-width:\s*600px/, 'min-width: 768px');
      });
    }
  });
  const sectionArt = root.querySelector('.demo-section-art');
  if (sectionArt && root.closest('.section')) root.closest('.section').prepend(sectionArt);
}

function applySection(section, layout) {
  if (!section) return;
  Object.entries(layout.section || {}).forEach(([name, value]) => {
    section.setAttribute(name, value);
  });
}

export function decorateDemoBlock(block) {
  const key = [...block.classList].find((name) => layouts[name]);
  const layout = layouts[key];
  if (!layout) {
    // eslint-disable-next-line no-console
    console.error('Unknown demo composition; retaining authored content.', block.className);
    return;
  }
  if (block.dataset.demoDecorated && block.querySelector('[data-demo-slot]')) return;
  const rows = [...block.children];
  const section = block.closest('.section');
  applySection(section, layout);
  const defaults = [...(section?.querySelectorAll('.default-content-wrapper') || [])];
  const external = defaults.flatMap((wrapper) => fields(wrapper));
  const allFields = rows.flatMap((row) => fields(row));
  const decoded = fill(layout.frame, layout.units.length ? external : allFields);
  if (layout.units.length) {
    const marker = decoded.fragment.querySelector('demo-rows');
    rows.forEach((row, index) => {
      const unit = fill(layout.units[index] || layout.units[0], fields(row));
      const element = unit.fragment.firstElementChild;
      if (element) element.append(...unit.remaining);
      marker.before(unit.fragment);
    });
    marker.remove();
  }
  block.replaceChildren(decoded.fragment, ...decoded.remaining);
  defaults.forEach((wrapper) => {
    if (!wrapper.textContent.trim() && !wrapper.querySelector('img')) wrapper.remove();
  });
  block.dataset.demoDecorated = 'true';
  finish(block);
}

export function decorateDemoDefaults(main) {
  main.querySelectorAll('.section').forEach((section) => {
    const key = [...section.classList].find((name) => layouts[name] && !layouts[name].name);
    if (!key || section.dataset.demoDecorated) return;
    const layout = layouts[key];
    applySection(section, layout);
    const decoded = fill(layout.frame, fields(section));
    section.replaceChildren(decoded.fragment, ...decoded.remaining);
    section.dataset.demoDecorated = 'true';
    finish(section);
  });
}
