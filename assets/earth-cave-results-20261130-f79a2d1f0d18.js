/** Result presentation only. Keep the original controls and their handlers. */
export function installCaveResults() {
    const panel = document.getElementById('panel');
    if (!panel)
        return;
    const abort = new AbortController(), signal = abort.signal;
    const held = new Set(), pointers = new Set(), carried = new Set(), carriedPointers = new Set(), freshPointers = new Set();
    let retry, lastPointerFresh = false;
    const background = new Map();
    const active = () => !!retry?.isConnected && !panel.hidden && !panel.inert && !document.querySelector('dialog[open]');
    const prevent = (event) => { event.preventDefault(); event.stopImmediatePropagation(); };
    const controls = () => [...panel.querySelectorAll('button,a[href],summary,select,input')].filter(e => !e.closest('[hidden]') && !e.matches(':disabled') && e.getClientRects().length > 0);
    function refresh() {
        const next = panel.hidden ? null : panel.querySelector('#retry');
        if (next === retry) {
            if (active()) {
                for (const element of background.keys())
                    element.inert = true;
                if (!panel.contains(document.activeElement))
                    retry?.focus({ preventScroll: true });
            }
            return;
        }
        if (!next) {
            retry = undefined;
            panel.classList.remove('cave-result-menu');
            carried.clear();
            carriedPointers.clear();
            freshPointers.clear();
            for (const [element, inert] of background)
                if (!document.body.classList.contains('orientation-blocked'))
                    element.inert = inert;
            background.clear();
            return;
        }
        retry = next;
        panel.classList.add('cave-result-menu');
        panel.scrollTop = 0;
        const content = document.createElement('div');
        content.className = 'cave-result-content';
        const title = panel.querySelector('#panel-title'), stats = panel.querySelector('dl'), actions = panel.querySelector('.actions'), slot = panel.querySelector('#radar-slot');
        const site = document.createElement('p');
        site.className = 'cave-result-site';
        const level = new URLSearchParams(location.search).get('level');
        site.textContent = ['1', '2', '3'].includes(level ?? '') ? 'NĀHUKU · SITE ' + level : 'NĀHUKU · LAVA TUBE';
        content.append(site);
        if (title)
            content.append(title);
        if (stats)
            content.append(stats);
        if (slot) {
            const details = document.createElement('details'), summary = document.createElement('summary');
            details.className = 'cave-result-settings';
            summary.textContent = 'Next run';
            details.append(summary, slot);
            content.append(details);
        }
        panel.prepend(content);
        if (actions)
            panel.append(actions);
        for (const element of document.querySelectorAll('body>header,body>nav')) {
            background.set(element, element.inert);
            element.inert = true;
        }
        carried.clear();
        carriedPointers.clear();
        freshPointers.clear();
        lastPointerFresh = false;
        for (const key of held)
            carried.add(key);
        for (const pointer of pointers)
            carriedPointers.add(pointer);
        if (active())
            retry.focus({ preventScroll: true });
    }
    const observer = new MutationObserver(refresh);
    observer.observe(panel, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'inert'] });
    refresh();
    window.addEventListener('keydown', event => {
        if (event.code === 'Space' || event.code === 'Enter') {
            held.add(event.code);
            if (active() && (event.repeat || carried.has(event.code))) {
                prevent(event);
                return;
            }
        }
        if (!active())
            return;
        if (event.key === 'Tab') {
            const items = controls(), index = items.indexOf(document.activeElement);
            if (event.shiftKey ? (index <= 0) : (index < 0 || index === items.length - 1)) {
                prevent(event);
                (event.shiftKey ? items[items.length - 1] : items[0])?.focus();
            }
        }
        if (event.code === 'Escape' && !(event.target instanceof Element && event.target.closest('select'))) {
            const details = panel.querySelector('.cave-result-settings[open]');
            if (details) {
                prevent(event);
                details.open = false;
                details.querySelector('summary')?.focus();
            }
        }
    }, { capture: true, signal });
    window.addEventListener('keyup', event => { held.delete(event.code); const old = carried.delete(event.code); if (old && active())
        prevent(event); }, { capture: true, signal });
    window.addEventListener('pointerdown', event => { pointers.add(event.pointerId); lastPointerFresh = false; if (active() && panel.contains(event.target))
        freshPointers.add(event.pointerId); }, { capture: true, signal });
    window.addEventListener('pointerup', event => {
        pointers.delete(event.pointerId);
        const old = carriedPointers.delete(event.pointerId), fresh = freshPointers.delete(event.pointerId);
        lastPointerFresh = active() && panel.contains(event.target) && fresh && !old;
        if (old && active() && panel.contains(event.target))
            prevent(event);
    }, { capture: true, signal });
    window.addEventListener('pointercancel', event => { pointers.delete(event.pointerId); carriedPointers.delete(event.pointerId); freshPointers.delete(event.pointerId); lastPointerFresh = false; }, { capture: true, signal });
    window.addEventListener('blur', () => { held.clear(); pointers.clear(); carried.clear(); carriedPointers.clear(); freshPointers.clear(); lastPointerFresh = false; }, { signal });
    document.addEventListener('click', event => {
        if (!active() || !panel.contains(event.target))
            return;
        if ((event.detail > 0 && !lastPointerFresh) || (event.detail === 0 && (carried.size > 0 || carriedPointers.size > 0))) {
            prevent(event);
            return;
        }
        lastPointerFresh = false;
    }, { capture: true, signal });
    document.addEventListener('focusin', event => { if (active() && !panel.contains(event.target))
        retry?.focus({ preventScroll: true }); }, { signal });
    window.addEventListener('pagehide', event => { if (!event.persisted) {
        observer.disconnect();
        abort.abort();
    } }, { signal });
}

"use strict";
// The released chooser owns Sites 1–3 and its retained classic URL.
installCaveResults();
