/* Focus-only bridge for the November 30 arcade release. The next full source
 * build omits this marked script: the equivalent behavior lives in menuFocus.ts,
 * play2Menu.ts and mercuryDusk.ts. Existing published gameplay stays unchanged. */
const marker = document.querySelector('script[data-astra-arcade-focus]');
const mode = marker?.getAttribute('data-astra-arcade-focus');
const observed = new Map();
const pending = new Map();

function visible(element) {
  return element && element.isConnected && !element.closest('[hidden],[inert]') && element.getClientRects().length > 0;
}

function actionFor(dialog) {
  if (mode === 'root' && dialog.closest('.mercury-dusk')) {
    const action = dialog.querySelector('[data-start]');
    return /^(Play(?: event)?|Resume)$/i.test(action?.textContent.trim() || '') ? action : null;
  }
  if ((mode === 'apollo' || mode === 'mars') && dialog.id === 'pause') {
    const selected = dialog.querySelector('[data-pause-tab][aria-selected="true"]');
    return mode === 'mars' && selected && selected.getAttribute('data-pause-tab') !== 'ride'
      ? selected : dialog.querySelector('#resume,[data-resume]');
  }
  if (mode === 'flight' && dialog.id === 'v3-launch') {
    return [...dialog.querySelectorAll('.v3-mode:not([hidden]) [id^="v3-play-"]')].find(visible);
  }
  if ((mode === 'flight' || mode === 'veil') && dialog.id === 'pause-dialog') return dialog.querySelector('#resume');
  if (mode === 'veil' && dialog.id === 'welcome') return dialog.querySelector('#launch');
  return null;
}

function cancel(container) {
  const frame = pending.get(container);
  if (frame !== undefined) cancelAnimationFrame(frame);
  pending.delete(container);
}

function focus(container, findAction) {
  cancel(container);
  function attempt() {
    pending.delete(container);
    if (!container.isConnected || container instanceof HTMLDialogElement && !container.open || window.AstraLoading?.canceled) return;
    if (window.AstraLoading?.blocked) {
      pending.set(container, requestAnimationFrame(attempt));
      return;
    }
    const action = findAction();
    if (visible(action)) action.focus({preventScroll: true});
  }
  attempt();
}

function watch(dialog) {
  if (observed.has(dialog)) return;
  const update = () => {
    if (dialog.open) focus(dialog, () => actionFor(dialog));
    else cancel(dialog);
  };
  const observer = new MutationObserver(update);
  observer.observe(dialog, {attributes: true, attributeFilter: ['open']});
  observed.set(dialog, observer);
  update();
}

function discover(node) {
  if (!(node instanceof Element)) return;
  if (node instanceof HTMLDialogElement) watch(node);
  node.querySelectorAll('dialog').forEach(watch);
  if (mode === 'root') {
    const sheets = node.matches('.p2-overlay') ? [node] : node.querySelectorAll('.p2-overlay');
    for (const sheet of sheets) focus(sheet, () => sheet.querySelector('[data-p2-launch]'));
  }
}

function start() {
  discover(document.body);
  // These games mount overlays and activity roots directly under body. Only
  // newly mounted roots are scanned; HUD updates never trigger subtree scans.
  const additions = new MutationObserver(records => {
    for (const record of records) for (const node of record.addedNodes) discover(node);
    for (const [dialog, observer] of observed) if (!dialog.isConnected) {
      observer.disconnect(); observed.delete(dialog); cancel(dialog);
    }
    for (const container of pending.keys()) if (!container.isConnected) cancel(container);
  });
  additions.observe(document.body, {childList: true});
  window.addEventListener('pagehide', event => {
    if (event.persisted) return;
    additions.disconnect();
    for (const observer of observed.values()) observer.disconnect();
    for (const container of pending.keys()) cancel(container);
  });
}
if (mode) {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once: true});
  else start();
}
