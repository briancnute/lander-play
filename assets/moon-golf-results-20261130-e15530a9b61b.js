/** Moon-only presentation. Keep the runtime's controls, handlers and score cells. */
export function installGolfResults() {
    const params = new URLSearchParams(location.search);
    if (params.get('v2') !== '1' || params.get('activity') !== 'golf')
        return;
    const result = document.getElementById('result');
    if (!result || result.dataset.golfResultsInstalled)
        return;
    result.dataset.golfResultsInstalled = 'true';
    const heldKeys = new Set(), heldPointers = new Set();
    let pendingFocus = null;
    const focusPending = () => {
        if (!pendingFocus || heldKeys.size || heldPointers.size)
            return;
        const target = pendingFocus;
        pendingFocus = null;
        if (target.isConnected && target.getClientRects().length && !document.querySelector('#options-dialog[open]'))
            target.focus({ preventScroll: true });
    };
    const focus = (target) => { pendingFocus = target; focusPending(); };
    // The game already consumes held keys across results. Delay our focus until
    // their release too; a press begun during a shot must not activate a new button.
    window.addEventListener('keydown', e => heldKeys.add(e.code), true);
    window.addEventListener('keyup', e => { heldKeys.delete(e.code); requestAnimationFrame(focusPending); }, true);
    window.addEventListener('pointerdown', e => heldPointers.add(e.pointerId), true);
    const release = (e) => { heldPointers.delete(e.pointerId); requestAnimationFrame(focusPending); };
    window.addEventListener('pointerup', release, true);
    window.addEventListener('pointercancel', release, true);
    window.addEventListener('blur', () => { heldKeys.clear(); heldPointers.clear(); pendingFocus = null; });
    let shotApplied = false, shotVisible = false;
    let options, footer;
    const next = document.getElementById('play-ball'), restart = document.getElementById('again'), exit = document.getElementById('next');
    function shot() {
        // Historical free-roam, scooter and time-trial results retain their own UI.
        if (!document.body.classList.contains('golf-hole4-trial'))
            return;
        if (result.hidden) {
            if (shotVisible) {
                pendingFocus = null;
                options.open = false;
                if (result.contains(document.activeElement))
                    document.getElementById('main')?.focus({ preventScroll: true });
            }
            shotVisible = false;
            return;
        }
        if (!shotApplied) {
            result.classList.add('golf-shot-result');
            result.setAttribute('role', 'region');
            result.setAttribute('aria-label', 'Shot result');
            const content = document.createElement('div');
            content.className = 'golf-result-content';
            for (const id of ['result-kicker', 'result-value', 'result-detail'])
                content.append(document.getElementById(id));
            options = document.createElement('details');
            options.className = 'golf-result-options';
            const summary = document.createElement('summary');
            summary.textContent = 'Shot options';
            options.append(summary, restart);
            content.append(options);
            footer = document.createElement('footer');
            footer.className = 'golf-result-footer';
            footer.append(next, exit);
            result.append(content, footer);
            shotApplied = true;
        }
        const complete = Boolean(next.hidden);
        options.hidden = complete;
        if (complete)
            footer.prepend(restart);
        else
            options.append(restart);
        restart.classList.toggle('golf-result-primary', complete);
        next.classList.add('golf-result-primary');
        if (!shotVisible)
            focus(complete ? restart : next);
        shotVisible = true;
    }
    function scorecard() {
        const card = document.querySelector('#golf-scorecard');
        if (!card || card.classList.contains('golf-result-card'))
            return;
        const primary = card.querySelector('#course-next'), table = card.querySelector('table'), header = card.querySelector('header');
        if (!primary || !table || !header)
            return;
        const actions = primary.parentElement, buttons = [...actions.querySelectorAll('button')], exit = buttons[buttons.length - 1];
        const scores = [...table.rows[2].cells].slice(1, -1), count = scores.filter(cell => cell.textContent !== '—').length;
        const done = count === scores.length;
        card.classList.add('golf-result-card');
        const content = document.createElement('div');
        content.className = 'golf-score-content';
        const status = document.createElement('p');
        status.className = 'golf-score-status';
        status.id = 'golf-score-status';
        status.textContent = done ? 'Round complete' : `Hole ${count} complete`;
        const title = header.querySelector('h1');
        title.id = 'golf-score-title';
        card.setAttribute('aria-labelledby', title.id);
        card.setAttribute('aria-describedby', status.id);
        for (const row of table.rows)
            row.cells[count]?.classList.add('golf-score-recent');
        content.append(header, status, table);
        if (!done && buttons.length === 3) {
            const details = document.createElement('details');
            details.className = 'golf-result-options';
            const summary = document.createElement('summary');
            summary.textContent = 'Round options';
            buttons[1].classList.add('golf-score-restart');
            details.append(summary, buttons[1]);
            content.append(details);
        }
        const footer = document.createElement('footer');
        footer.className = 'golf-score-footer';
        exit.classList.add('golf-score-exit');
        exit.textContent = 'Exit';
        footer.append(primary, exit);
        actions.remove();
        card.append(content, footer);
        focus(primary);
    }
    const shotObserver = new MutationObserver(shot);
    shotObserver.observe(result, { attributes: true, attributeFilter: ['hidden'] });
    const cardsObserver = new MutationObserver(scorecard);
    cardsObserver.observe(document.body, { childList: true });
    shot();
    scorecard();
}

"use strict";
installGolfResults();
