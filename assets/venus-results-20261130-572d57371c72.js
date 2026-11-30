/** Presentation and native input only. Flight state and storage stay with main. */
export function installVeilResults() {
    const abort = new AbortController(), signal = abort.signal;
    const held = new Set(), pointers = new Set();
    const carried = new Set(), carriedPointers = new Set(), freshPointers = new Set();
    const watched = new Set();
    const returns = new WeakMap();
    let current, lastPointerFresh = false;
    const resultFor = (target) => target instanceof Element ? target.closest('dialog.veil-result-menu') : null;
    const topmost = (dialog) => {
        const open = document.querySelectorAll('dialog[open]');
        return dialog.open && open[open.length - 1] === dialog;
    };
    const prevent = (event) => { event.preventDefault(); event.stopImmediatePropagation(); };
    function prepare(dialog) {
        dialog.classList.add('veil-result-menu');
        const lightning = dialog.id === 'lightning-result';
        const primary = dialog.querySelector(lightning ? '.strike-retry' : '#result-main');
        if (!primary)
            return;
        if (primary.textContent !== 'Retry')
            primary.textContent = 'Retry';
        const exit = dialog.querySelector(lightning ? '.strike-back' : '.action-exit');
        if (exit && exit.textContent !== 'Exit')
            exit.textContent = 'Exit';
        if (!lightning) {
            dialog.setAttribute('aria-label', 'Through the Veil result');
            const failure = !dialog.querySelector('.ecard');
            dialog.classList.toggle('veil-result-failure', failure);
            // The portrait postcard scrolls on short landscape screens. Keep its actual
            // completion time alongside Retry there, without changing the saved card.
            const actions = dialog.querySelector('.ascent-result-actions'), time = dialog.querySelector('.venus-route-postcard .ecard-score');
            let summary = dialog.querySelector('.veil-result-time');
            if (actions && time) {
                if (!summary) {
                    summary = document.createElement('div');
                    summary.className = 'veil-result-time';
                    summary.setAttribute('aria-hidden', 'true');
                    summary.innerHTML = '<small>Completion time</small><strong></strong>';
                    actions.prepend(summary);
                }
                const value = summary.querySelector('strong');
                if (value.textContent !== time.textContent)
                    value.textContent = time.textContent;
            }
            else
                summary?.remove();
            if (failure) {
                const kicker = dialog.querySelector('#result-kicker'), detail = dialog.querySelector('#result-detail');
                if (kicker && kicker.textContent !== 'FLIGHT ENDED')
                    kicker.textContent = 'FLIGHT ENDED';
                if (detail)
                    detail.hidden = true;
            }
        }
        if (current === dialog)
            return;
        current = dialog;
        carried.clear();
        carriedPointers.clear();
        freshPointers.clear();
        lastPointerFresh = false;
        for (const key of held)
            carried.add(key);
        for (const pointer of pointers)
            carriedPointers.add(pointer);
        const back = returns.get(dialog);
        returns.delete(dialog);
        if (back?.isConnected) {
            back.focus({ preventScroll: true });
        }
        else {
            dialog.scrollTop = 0;
            const card = dialog.querySelector('#v3-result-card');
            if (card)
                card.scrollTop = 0;
            primary.focus({ preventScroll: true });
        }
    }
    function refresh() {
        if (current && !current.open) {
            current = undefined;
            carried.clear();
            carriedPointers.clear();
            freshPointers.clear();
        }
        for (const dialog of watched)
            if (dialog.open)
                prepare(dialog);
    }
    const observer = new MutationObserver(refresh);
    function watch() {
        for (const id of ['result', 'lightning-result']) {
            const dialog = document.getElementById(id);
            if (dialog instanceof HTMLDialogElement && !watched.has(dialog)) {
                watched.add(dialog);
                observer.observe(dialog, { attributes: true, attributeFilter: ['open'], childList: true, subtree: true });
            }
        }
        refresh();
    }
    const additions = new MutationObserver(watch);
    additions.observe(document.body, { childList: true });
    watch();
    window.addEventListener('keydown', event => {
        if (event.code !== 'Space' && event.code !== 'Enter')
            return;
        held.add(event.code);
        const dialog = resultFor(event.target);
        if (dialog && topmost(dialog) && (event.repeat || carried.has(event.code)))
            prevent(event);
    }, { capture: true, signal });
    window.addEventListener('keyup', event => {
        held.delete(event.code);
        const old = carried.delete(event.code), dialog = resultFor(event.target);
        if (old && dialog && topmost(dialog))
            prevent(event);
    }, { capture: true, signal });
    window.addEventListener('pointerdown', event => {
        pointers.add(event.pointerId);
        lastPointerFresh = false;
        const dialog = resultFor(event.target);
        if (dialog && topmost(dialog))
            freshPointers.add(event.pointerId);
    }, { capture: true, signal });
    window.addEventListener('pointerup', event => {
        pointers.delete(event.pointerId);
        const old = carriedPointers.delete(event.pointerId), fresh = freshPointers.delete(event.pointerId), dialog = resultFor(event.target);
        lastPointerFresh = !!dialog && topmost(dialog) && fresh && !old;
        if (old && dialog && topmost(dialog))
            prevent(event);
    }, { capture: true, signal });
    window.addEventListener('pointercancel', event => { pointers.delete(event.pointerId); carriedPointers.delete(event.pointerId); freshPointers.delete(event.pointerId); lastPointerFresh = false; }, { capture: true, signal });
    window.addEventListener('blur', () => { held.clear(); pointers.clear(); carried.clear(); carriedPointers.clear(); freshPointers.clear(); lastPointerFresh = false; }, { signal });
    document.addEventListener('click', event => {
        const dialog = resultFor(event.target);
        if (!dialog || !topmost(dialog))
            return;
        if ((event.detail > 0 && !lastPointerFresh) || (event.detail === 0 && (carried.size > 0 || carriedPointers.size > 0))) {
            prevent(event);
            return;
        }
        lastPointerFresh = false;
        const button = event.target instanceof Element ? event.target.closest('button') : null;
        if (!button)
            return;
        if (button.matches('.ecard-records-link'))
            returns.set(dialog, button);
        if (button.matches('.strike-craft')) {
            document.querySelector('.craft-modal')?.addEventListener('close', () => {
                if (topmost(dialog) && button.isConnected)
                    button.focus({ preventScroll: true });
            }, { once: true, signal });
        }
        if (button.matches('.action-site')) {
            const info = document.querySelector('.info-modal');
            if (!info)
                return;
            prevent(event);
            info.showModal();
            info.scrollTop = 0;
            info.querySelector('.close')?.focus({ preventScroll: true });
            info.addEventListener('close', () => { if (topmost(dialog) && button.isConnected)
                button.focus({ preventScroll: true }); }, { once: true, signal });
        }
    }, { capture: true, signal });
    window.addEventListener('pagehide', event => { if (!event.persisted) {
        observer.disconnect();
        additions.disconnect();
        abort.abort();
    } }, { signal });
}

"use strict";
// This entry belongs only to Venus. Campaign/debrief and the lightning lab keep
// their existing flow; Catatumbo imports main.ts through its own entry.
const params = new URLSearchParams(location.search);
if (params.get('v2') === '1' && params.get('dev') !== '1')
    installVeilResults();
