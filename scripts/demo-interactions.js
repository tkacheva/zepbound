export function bindDemoInteractions(root) {
  if (root.dataset.demoInteractions) return;
  root.dataset.demoInteractions = 'true';
  root.addEventListener('click', (event) => {
    const toggle = event.target.closest('.replica-menu-toggle');
    if (toggle) {
      const menu = root.querySelector(`#${toggle.getAttribute('aria-controls')}`);
      if (menu) {
        menu.hidden = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!menu.hidden));
        toggle.setAttribute('aria-label', menu.hidden ? 'Open menu' : 'Close menu');
      }
    }
    const opener = event.target.closest('[data-open-modal]');
    if (opener) {
      const dialogs = [...document.querySelectorAll('dialog[data-modal]')];
      const dialog = dialogs.find((item) => item.dataset.modal === opener.dataset.openModal
        && !item.closest('[hidden]'));
      if (dialog) {
        event.preventDefault();
        const marker = document.createComment('demo dialog');
        dialog.before(marker);
        document.body.append(dialog);
        dialog.addEventListener('close', () => marker.replaceWith(dialog), { once: true });
        dialog.showModal();
      }
    }
    const close = event.target.closest('[data-close-dialog]');
    if (close) close.closest('dialog').close();
    const tab = event.target.closest('[role="tab"]');
    if (tab) {
      const tabs = [...document.querySelectorAll('.replica-tabs')];
      const group = tabs.indexOf(tab.closest('.replica-tabs'));
      tabs[group].querySelectorAll('[role="tab"]').forEach((item) => {
        item.setAttribute('aria-selected', String(item === tab));
      });
      document.querySelectorAll(`[data-tab-group="${group}"]`).forEach((panel) => {
        panel.hidden = panel.dataset.audiencePanel !== tab.dataset.audience;
      });
    }
  });
  root.addEventListener('submit', (event) => {
    if (event.target.matches('[data-demo-form]')) event.preventDefault();
  });
  root.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    root.querySelectorAll('.replica-menu-toggle[aria-expanded="true"]').forEach((toggle) => {
      toggle.click();
      toggle.focus();
    });
  });
}

export function disableDemoSubmissions(root) {
  root.querySelectorAll('[data-demo-form] button,[data-quiz-status] ~ button,[data-demo-control]')
    .forEach((button) => { button.disabled = true; });
  root.querySelectorAll('form').forEach((form) => {
    form.setAttribute('autocomplete', 'off');
    form.removeAttribute('action');
  });
}
