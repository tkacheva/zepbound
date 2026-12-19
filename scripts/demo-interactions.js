export function bindDemoInteractions(root) {
  if (root.dataset.demoInteractions) return;
  root.dataset.demoInteractions = 'true';
  root.addEventListener('click', (event) => {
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
}

export function bindDemoNavigation(block) {
  const panel = block.querySelector('.demo-nav-panel');
  const bar = block.querySelector('.demo-nav-bar');
  const toggle = block.querySelector('.demo-nav-toggle');
  const brand = block.querySelector('.demo-nav-brand');
  const lilly = block.querySelector('.demo-nav-lilly');
  const bottom = block.querySelector('.demo-nav-bottom');
  const navigation = block.querySelector('.demo-nav-navigation');
  const audiences = block.querySelector('.demo-nav-audiences');
  const audienceItems = [...block.querySelectorAll('.demo-nav-audience')];
  const consumers = block.querySelector('.demo-nav-consumers');
  const contact = block.querySelector('.demo-nav-contact');
  const marker = document.createComment('navigation controls');
  const desktop = window.matchMedia('(width >= 900px)');
  const updateLayout = () => {
    block.querySelectorAll('.demo-nav-group').forEach((group) => {
      group.open = desktop.matches;
      const summary = group.querySelector('summary');
      summary.tabIndex = desktop.matches ? -1 : 0;
      if (desktop.matches) summary.setAttribute('aria-disabled', 'true');
      else summary.removeAttribute('aria-disabled');
    });
    if (lilly) (desktop.matches ? brand : bottom).prepend(lilly);
    audienceItems.forEach((audience) => {
      if (desktop.matches) audiences.append(audience);
      else {
        navigation.insertBefore(
          audience,
          audience.classList.contains('demo-nav-audience-consumers') ? consumers : contact,
        );
      }
    });
  };
  const observer = new MutationObserver(() => {
    if (!block.isConnected || !block.contains(panel)) panel.close();
  });
  toggle.addEventListener('click', () => {
    if (panel.open) {
      panel.close();
    } else {
      bar.before(marker);
      panel.querySelector('.demo-nav-panel-header').append(bar);
      updateLayout();
      panel.showModal();
      panel.scrollTop = 0;
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close menu');
      toggle.focus({ preventScroll: true });
      desktop.addEventListener('change', updateLayout);
      observer.observe(document.body, { childList: true, subtree: true });
    }
  });
  panel.addEventListener('close', () => {
    desktop.removeEventListener('change', updateLayout);
    observer.disconnect();
    if (lilly) brand.prepend(lilly);
    marker.replaceWith(bar);
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    if (toggle.isConnected) toggle.focus({ preventScroll: true });
  });
  panel.addEventListener('click', (event) => {
    if (event.target.closest('.demo-nav-group summary') && desktop.matches) {
      event.preventDefault();
    } else if (event.target.closest('a[href]')) {
      panel.close();
    } else if (event.target === panel) {
      const box = panel.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right
        || event.clientY < box.top || event.clientY > box.bottom) panel.close();
    }
  });
  panel.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const controls = [...panel.querySelectorAll('a[href], button, summary, [tabindex]')]
      .filter((control) => control.tabIndex >= 0 && !control.disabled
        && control.getClientRects().length);
    const first = controls[0];
    const last = controls.at(-1);
    if ((event.shiftKey && document.activeElement === first)
      || (!event.shiftKey && document.activeElement === last)) {
      event.preventDefault();
      (event.shiftKey ? last : first)?.focus();
    }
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
