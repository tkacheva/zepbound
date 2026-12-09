document.querySelectorAll('.replica-menu-toggle').forEach((toggle) => {
  toggle.addEventListener('click', () => {
    const menu = document.getElementById(toggle.getAttribute('aria-controls'));
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    menu.hidden = expanded;
    toggle.setAttribute('aria-expanded', String(!expanded));
    toggle.setAttribute('aria-label', expanded ? 'Open menu' : 'Close menu');
  });
});

document.querySelectorAll('[data-open-modal]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const dialog = document.querySelector(`[data-modal="${link.dataset.openModal}"]`);
    if (dialog) {
      event.preventDefault();
      const parent = dialog.parentNode;
      const next = dialog.nextSibling;
      document.body.append(dialog);
      dialog.addEventListener('close', () => parent.insertBefore(dialog, next), { once: true });
      dialog.showModal();
    }
  });
});

document.querySelectorAll('[data-close-dialog]').forEach((close) => {
  close.addEventListener('click', () => close.closest('dialog').close());
});

document.querySelectorAll('.replica-tabs').forEach((tabs, group) => {
  tabs.querySelectorAll('[role="tab"]').forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.querySelectorAll('[role="tab"]').forEach((other) => {
        other.setAttribute('aria-selected', String(other === tab));
      });
      document.querySelectorAll(`[data-tab-group="${group}"]`).forEach((panel) => {
        panel.hidden = panel.dataset.audiencePanel !== tab.dataset.audience;
      });
    });
  });
});

document.querySelectorAll('[data-demo-form]').forEach((form, index) => {
  const status = form.querySelector('[role="status"]');
  status.id = `replica-form-status-${index}`;
  form.addEventListener('submit', (event) => event.preventDefault());
  form.querySelectorAll('button').forEach((button) => {
    button.disabled = true;
    button.setAttribute('aria-describedby', status.id);
  });
});

document.querySelectorAll('[data-quiz-status]').forEach((status, index) => {
  status.id = `replica-quiz-status-${index}`;
  status.closest('dialog').querySelectorAll('[data-demo-control]').forEach((button) => {
    button.disabled = true;
    button.setAttribute('aria-describedby', status.id);
  });
});
