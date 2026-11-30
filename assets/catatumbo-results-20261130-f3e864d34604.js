/** Presentation and native input only. Flight state and storage stay with main. */
export function installCatatumboResults() {
    const abort = new AbortController(), signal = abort.signal;
    const held = new Set(), pointers = new Set();
    const carried = new Set(), carriedPointers = new Set(), freshPointers = new Set();
    const watched = new Set();
    const returns = new WeakMap();
    let current, lastPointerFresh = false;
    const resultFor = (target) => target instanceof Element ? target.closest('dialog.catatumbo-result-menu') : null;
    const topmost = (dialog) => {
        const open = document.querySelectorAll('dialog[open]');
        return dialog.open && open[open.length - 1] === dialog;
    };
    const prevent = (event) => { event.preventDefault(); event.stopImmediatePropagation(); };
    function sheet(kind, title, parent, opener) {
        const dialog = document.createElement('dialog');
        dialog.className = 'catatumbo-result-sheet catatumbo-result-' + kind;
        dialog.setAttribute('aria-label', title);
        const header = document.createElement('header'), heading = document.createElement('h2'), close = document.createElement('button'), content = document.createElement('div'), footer = document.createElement('footer');
        heading.textContent = title;
        close.type = 'button';
        close.className = 'sheet-close';
        close.textContent = '×';
        close.setAttribute('aria-label', 'Close ' + title);
        close.onclick = () => dialog.close();
        header.append(heading, close);
        content.className = 'sheet-content';
        footer.className = 'sheet-actions';
        dialog.append(header, content, footer);
        document.body.append(dialog);
        dialog.addEventListener('cancel', event => { event.preventDefault(); dialog.close(); }, { signal });
        dialog.addEventListener('close', () => { dialog.remove(); if (topmost(parent) && opener.isConnected)
            opener.focus({ preventScroll: true }); }, { once: true, signal });
        return { dialog, content, footer, close };
    }
    function openDetails(parent, opener) {
        const { dialog, content, footer, close } = sheet('details', 'Activity details', parent, opener);
        const objective = document.createElement('p');
        objective.textContent = 'Collect six samples across Lake Maracaibo, then reach the far-shore beacon.';
        content.append(objective);
        const controls = document.getElementById('welcome')?.querySelector('.instructions');
        if (controls)
            content.append(controls.cloneNode(true));
        const about = document.createElement('details'), label = document.createElement('summary');
        label.textContent = 'Scoring & about this place';
        about.append(label);
        const notes = document.getElementById('welcome')?.querySelector('p.fine');
        if (notes) {
            const text = document.createElement('p');
            text.textContent = notes.textContent;
            about.append(text);
        }
        content.append(about);
        footer.remove();
        dialog.showModal();
        close.focus({ preventScroll: true });
    }
    function openCraft(parent, opener) {
        const { dialog, content, footer, close } = sheet('craft', 'Change craft', parent, opener), drafts = [];
        // Draft the existing Earth choices. Only Done invokes the game's established
        // appearance handlers; cancel/Escape never write settings or flight state.
        for (const [id, title] of [['launch-face', 'Craft'], ['launch-accent', 'Hull'], ['launch-badge', 'Patch']]) {
            const original = document.getElementById(id);
            if (!(original instanceof HTMLSelectElement))
                continue;
            const label = document.createElement('label'), draft = original.cloneNode(true);
            label.textContent = title;
            draft.id = 'catatumbo-result-' + id;
            draft.value = original.value;
            if (!original.value) {
                draft.add(new Option('Keep current craft', ''), 0);
                draft.value = '';
            }
            label.append(draft);
            content.append(label);
            drafts.push({ original, draft });
        }
        const cancel = document.createElement('button'), done = document.createElement('button');
        cancel.type = done.type = 'button';
        cancel.textContent = 'Cancel';
        done.textContent = 'Done';
        done.className = 'sheet-primary';
        cancel.onclick = () => dialog.close();
        done.onclick = () => { for (const { original, draft } of drafts)
            if (draft.value && draft.value !== original.value) {
                original.value = draft.value;
                original.dispatchEvent(new Event('change', { bubbles: true }));
            } dialog.close(); };
        footer.append(cancel, done);
        dialog.showModal();
        (drafts[0]?.draft ?? close).focus({ preventScroll: true });
    }
    function prepare(dialog) {
        dialog.classList.add('catatumbo-result-menu');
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
            dialog.setAttribute('aria-label', 'Catatumbo Lightning result');
            const failure = !dialog.querySelector('.ecard');
            dialog.classList.toggle('catatumbo-result-failure', failure);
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
            prevent(event);
            openCraft(dialog, button);
        }
        if (button.matches('.action-site')) {
            prevent(event);
            openDetails(dialog, button);
        }
    }, { capture: true, signal });
    window.addEventListener('pagehide', event => { if (!event.persisted) {
        observer.disconnect();
        additions.disconnect();
        abort.abort();
    } }, { signal });
}

"use strict";
// This entry is owned by Catatumbo; Venus and its campaign use other entries.
installCatatumboResults();
