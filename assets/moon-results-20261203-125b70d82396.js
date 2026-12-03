/** Moon result presentation only; existing handlers, input guard and saves remain authoritative. */
export function installMoonResults() {
    const params = new URLSearchParams(location.search);
    if (params.get('world') !== 'moon' || params.get('v2') !== '1' || !['shkr', 'ari'].includes(params.get('site') ?? ''))
        return;
    const result = document.querySelector('#result');
    if (!result)
        return;
    const abort = new AbortController();
    let opened = false, returnTo;
    const front = () => result.open && !Array.from(document.querySelectorAll('dialog[open]')).some(d => d !== result && d.matches(':modal'));
    function refresh() {
        const content = result.querySelector('.v3-result'), actions = content?.querySelector('.v3-result-actions');
        if (!result.open) {
            opened = false;
            return;
        }
        if (!content || !actions)
            return;
        result.classList.add('moon-result-menu');
        result.setAttribute('aria-label', params.get('site') === 'shkr' ? 'Shackleton Rim result' : 'Aristarchus result');
        const retry = actions.querySelector('#v3-retry'), exit = actions.querySelector('#v3-result-exit');
        if (retry && retry.textContent !== 'Retry')
            retry.textContent = 'Retry';
        // Match visual order and keyboard order, retaining each original click handler.
        if (retry && exit && retry.nextElementSibling !== exit)
            retry.after(exit);
        if (!content.querySelector('.moon-result-detail')) {
            const detail = document.createElement('div');
            detail.className = 'moon-result-detail';
            for (const child of Array.from(content.children))
                if (child !== actions)
                    detail.append(child);
            content.prepend(detail);
        }
        const score = content.querySelector('.ecard-run-comparison tbody tr:first-child .box-value');
        if (score && !actions.querySelector('.moon-result-score')) {
            const summary = document.createElement('p');
            summary.className = 'moon-result-score';
            const label = document.createElement('small');
            label.textContent = 'Score';
            const value = document.createElement('strong');
            value.textContent = score.textContent;
            summary.append(label, value);
            actions.prepend(summary);
        }
        if (!front())
            return;
        if (returnTo?.isConnected) {
            returnTo.focus({ preventScroll: true });
            returnTo = undefined;
            opened = true;
        }
        else if (!opened) {
            opened = true;
            content.querySelector('.moon-result-detail')?.scrollTo(0, 0);
            retry?.focus({ preventScroll: true });
        }
    }
    // Safari does not always focus a clicked button. Capture the opener before
    // Records stores its return target, including when the postcard was scrolled.
    result.addEventListener('click', event => {
        const button = event.target instanceof Element ? event.target.closest('.ecard-records-link,#v3-edit-craft') : null;
        if (button) {
            returnTo = button;
            button.focus({ preventScroll: true });
        }
    }, { capture: true, signal: abort.signal });
    result.addEventListener('ecard-page', () => result.querySelector('.moon-result-detail')?.scrollTo(0, 0), { capture: true, signal: abort.signal });
    const observer = new MutationObserver(refresh);
    observer.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['open'] });
    refresh();
    window.addEventListener('pagehide', () => { observer.disconnect(); abort.abort(); }, { once: true, signal: abort.signal });
}
installMoonResults();
