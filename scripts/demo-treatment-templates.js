const slot = (role, className = '') => `<div class="${className}" data-demo-slot="${role}"></div>`;
const text = (className = '') => slot('p', className);
const heading = (className = '') => slot('heading', className);
const media = (className = '') => slot('media', `demo-media ${className}`);
const cta = (className = '') => slot('cta', `demo-cta ${className}`);
const container = (content) => `<div class="replica-container">${content}</div>`;
const responsive = (className) => `<div class="demo-responsive-media ${className}">${media('demo-desktop-picture')}${media('demo-mobile-picture')}</div>`;
const defaults = (frame, section = {}) => ({
  frame: container(frame), units: [], name: null, section,
});
const composition = (name, frame, units = []) => ({
  frame: container(frame), units, name, section: {},
});

export default function treatmentLayouts(base) {
  const clinical = `${heading()}${text()}${slot('list')}${text()}${slot('list')}${text()}${slot('list')}${text()}`;
  const indications = `${heading()}${text()}${slot('list')}${text()}`;
  return {
    'osa-treatment-hero': composition(
      'demo-hero',
      `<div class="replica-hero">${responsive('demo-hero-media')}<div class="replica-brand">${media('osa-treatment-lilly')}${media('osa-treatment-logo')}</div><article class="replica-hero-copy">${heading('osa-treatment-title')}${text('osa-treatment-description')}<nav class="osa-treatment-page-nav" aria-label="On this page">${text('osa-treatment-eyebrow')}${cta('replica-cta-outline')}${cta('replica-cta-outline osa-treatment-last-cta')}</nav></article></div>`,
    ),
    'osa-treatment-intro': defaults(heading('osa-treatment-display'), {
      'data-demo-offline': 'true',
    }),
    'osa-treatment-overview': defaults(`<div class="osa-treatment-overlap" aria-hidden="true"></div>${heading('osa-treatment-small-heading')}${text()}${text()}${slot('list')}`, {
      id: 'what_is_zepbound',
    }),
    'osa-treatment-claim': base['sleep-apnea-breathe-better-during-sleep'],
    'osa-treatment-quote': composition(
      'demo-banner',
      `<div class="replica-photo-banner">${responsive('replica-photo-banner-media')}<blockquote class="replica-photo-banner-content">${text('osa-treatment-quote-mark')}${text('osa-treatment-quote-copy')}${text('osa-treatment-quote-author')}</blockquote></div>`,
    ),
    'osa-treatment-remission': defaults(`${heading()}${text('body-medium')}`, {
      id: 'pap-study-details',
    }),
    'osa-treatment-safety-first': defaults(`${media('osa-treatment-warning-icon')}${text('osa-treatment-safety-label')}${text()}${text('osa-treatment-last')}`),
    'osa-treatment-results': composition(
      'demo-feature',
      `${heading('osa-treatment-eyebrow')}${text('osa-treatment-results-title')}${text('body-medium osa-treatment-muted')}${text('osa-treatment-results-subtitle')}${text('body-medium osa-treatment-muted')}${text('body-medium osa-treatment-muted')}<div class="replica-grid osa-treatment-weight-result">${heading('osa-treatment-weight-claim')}${media('replica-image')}</div>`,
    ),
    'osa-treatment-safety-second': defaults(`${media('osa-treatment-warning-icon')}${text('osa-treatment-safety-label')}${text()}${text()}${text('osa-treatment-last')}`),
    'osa-treatment-signup-banner': composition(
      'demo-banner',
      `<div class="replica-photo-banner">${responsive('replica-photo-banner-media')}<div class="replica-photo-banner-content">${media('osa-treatment-banner-icon')}<div class="osa-treatment-signup-title">${heading()}${heading()}${heading()}</div>${text()}<div data-open-modal="osa-treatment-signup">${cta()}</div></div></div>`,
    ),
    'osa-treatment-signup': composition(
      'demo-dialog',
      '<dialog class="replica-dialog" data-modal="osa-treatment-signup" aria-label="Demo signup"><button class="replica-close" type="button" data-close-dialog aria-label="Close dialog">X</button><div class="osa-treatment-dialog-content"><demo-rows></demo-rows></div><p class="replica-demo-note">Demo only: submission is disabled. Do not enter personal or health information.</p><button type="button" disabled>Submit</button></dialog>',
      ['<div class="osa-treatment-signup-fields"></div>'],
    ),
    'osa-treatment-savings': composition(
      'demo-columns',
      `<div class="demo-section-art" data-demo-background>${responsive('osa-treatment-savings-art')}</div><div class="replica-grid"><div class="osa-treatment-savings-spacer" aria-hidden="true"></div><demo-rows></demo-rows></div>`,
      [
        `<article>${text('body-small osa-treatment-dose')}${heading()}${text()}${cta()}${cta()}</article>`,
      ],
    ),
    'osa-treatment-resources': defaults(`${text('osa-treatment-eyebrow')}${heading()}${text()}${cta()}`, {
      id: 'resources',
    }),
    'osa-treatment-app': composition(
      'demo-feature',
      '<div class="replica-grid"><demo-rows></demo-rows></div>',
      [
        `<article>${media('replica-image')}</article>`,
        `<article>${text('osa-treatment-eyebrow')}${heading()}${text('body-large')}${slot('list', 'body-large')}${text('body-large')}${cta()}${cta()}</article>`,
      ],
    ),
    'osa-treatment-copyright': defaults(text('body-medium')),
    'osa-treatment-safety': composition(
      'demo-safety',
      `<details class="replica-safety"><summary>${heading()}<span aria-hidden="true">+</span></summary><div class="replica-safety-copy"><article>${clinical}</article><article>${indications}</article></div></details>`,
    ),
  };
}
