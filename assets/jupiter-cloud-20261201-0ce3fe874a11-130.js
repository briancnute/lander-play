import{r as e}from"./SpecialRunBook-CkLsT1Qb.js";import{i as t}from"./jupiter-cloud-20261201-0ce3fe874a11-237.js";import{a as n,i as r,n as i,r as a,t as o}from"./jupiter-cloud-20261201-0ce3fe874a11-167.js";import{t as s}from"./jupiter-cloud-20261201-0ce3fe874a11-92.js";import{n as c,r as l}from"./activity-info-CziKZuqL.js";/* empty css                          */function u(...__astraArguments){return ((activityFamily,activityInfo,historicalSpecial,metricCohort,openActivityStats,openTerminatorRecords,playerRecordText,recordsTable,specialRecordColumns,specialRuns)=>{
function openSpecialRunRecords(scope, title, legacy = [], activity, targetId) {
    if (scope === 'mercury_dusk' || scope.startsWith('mercury_dusk:'))
        return openTerminatorRecords(scope, activity, targetId, legacy);
    const focus = document.activeElement, dialog = document.createElement('dialog');
    dialog.className = 'special-run-records records-book';
    const header = document.createElement('header');
    header.className = 'rb-header';
    const h = document.createElement('h2');
    h.textContent = 'Records';
    const close = document.createElement('button');
    close.textContent = 'Close';
    close.onclick = () => dialog.close();
    header.append(h, close);
    const display = (name) => { const info = activityInfo(name); return playerRecordText(info.name + (info.variant && !['Selected lighting', 'Selected hole', 'Free exploration'].includes(info.variant) && info.variant !== info.name ? ' · ' + info.variant : '')); };
    const fromPostcard = !!targetId, runs = specialRuns(scope), target = runs.find(r => r.id === targetId);
    const cohorts = new Map(runs.map(r => [metricCohort(r), r]));
    const groups = [...cohorts.keys()], historical = new Set([...cohorts].filter(([, r]) => historicalSpecial(r, runs)).map(([key]) => key));
    const groupTitle = (key) => { const r = runs.find(r => metricCohort(r) === key); const context = r.metrics.filter(m => ['Course', 'Hole', 'Rover', 'Difficulty', 'Era', 'Route'].includes(m.label)).map(m => playerRecordText(m.value)); const base = display(r.activity); return [base, ...context.filter(v => !base.includes(v))].filter((v, i, a) => a.indexOf(v) === i).join(' · '); };
    const family = activity && !activity.includes('·') ? activityFamily(activity) : undefined;
    let history = !!target && historical.has(metricCohort(target));
    const initial = target ? metricCohort(target) : activity ? [...runs].sort((a, b) => b.at - a.at).find(r => r.activity === activity && !historical.has(metricCohort(r))) : undefined;
    let selected = typeof initial === 'string' ? initial : family ? 'family' : initial ? metricCohort(initial) : activity ? 'empty' : '';
    const context = document.createElement('p');
    context.className = 'rb-context';
    const filter = document.createElement('select');
    filter.setAttribute('aria-label', 'Activity and course');
    const current = document.createElement('button');
    current.textContent = 'Current records';
    current.dataset.recordPeriod = 'current';
    current.onclick = () => { history = false; selected = family ? 'family' : activity ? 'empty' : ''; render(); dialog.scrollTop = 0; (filter.hidden ? close : filter).focus(); };
    const area = document.createElement('div');
    area.className = 'special-record-table';
    const archive = document.createElement('details');
    archive.className = 'rb-history';
    const archiveTitle = document.createElement('summary');
    archiveTitle.textContent = 'History';
    archive.append(archiveTitle);
    if (historical.size) {
        const earlier = document.createElement('button');
        earlier.textContent = 'Earlier scoring rules';
        earlier.dataset.recordPeriod = 'historical';
        earlier.onclick = () => { history = true; selected = family ? 'family' : ''; render(); dialog.scrollTop = 0; (filter.hidden ? close : filter).focus(); };
        archive.append(earlier);
    }
    if (legacy.length) {
        const label = document.createElement('h3');
        label.textContent = 'Earlier saved bests';
        archive.append(label);
        for (const m of legacy) {
            const p = document.createElement('p');
            p.textContent = playerRecordText(m.label) + ': ' + playerRecordText(m.value);
            archive.append(p);
        }
    }
    const location = scope.startsWith('surface:moon') ? 'Moon · Moonlight Playground' : scope.startsWith('surface:gale') ? 'Mars · Mount Sharp' : scope.startsWith('surface:jezero') ? 'Mars · Jezero Crater' : title;
    function render() {
        const available = groups.filter(key => historical.has(key) === history);
        filter.replaceChildren(new Option('All activities', ''));
        for (const key of available)
            filter.add(new Option(groupTitle(key), key));
        if (family) {
            filter.add(new Option(family + ' · all courses', 'family'));
        }
        if (selected === 'empty') {
            const key = available.find(key => runs.find(r => metricCohort(r) === key)?.activity === activity);
            if (key)
                selected = key;
            else
                filter.add(new Option(display(activity), 'empty'));
        }
        if (selected && !['family', 'empty'].includes(selected) && !available.includes(selected))
            selected = '';
        filter.value = selected;
        filter.hidden = fromPostcard || available.length <= 1 && !!activity;
        current.hidden = !history;
        context.textContent = location + (history ? ' · Earlier records' : '') + (selected === 'empty' ? ' · ' + display(activity) : selected === 'family' ? ' · ' + family : '');
        dialog.setAttribute('aria-label', context.textContent + ' · Records');
        const rows = runs.filter(r => historical.has(metricCohort(r)) === history && (!selected || selected === 'family' && activityFamily(r.activity) === family || metricCohort(r) === selected));
        area.replaceChildren();
        const keys = [...new Set(rows.map(metricCohort))];
        for (const key of keys) {
            const group = rows.filter(r => metricCohort(r) === key), columns = specialRecordColumns(group), score = columns.find(c => c.key === 'score');
            const completed = group.filter(r => r.status === 'finished'), best = [...completed].sort((a, b) => (score.direction === 'asc' ? a.score - b.score : b.score - a.score) || b.at - a.at)[0];
            const card = document.createElement('section');
            card.className = 'rb-best';
            card.dataset.cohort = key;
            const label = document.createElement('h3');
            label.className = 'rb-best-label';
            label.textContent = groupTitle(key);
            const value = document.createElement('p');
            value.className = 'rb-best-value';
            value.textContent = best ? `${Number(best.score.toFixed(2))} ${best.unit}` : 'No completed runs saved';
            const meta = document.createElement('p');
            meta.className = 'rb-best-meta';
            meta.textContent = best ? `Best saved run · ${completed.length} completed` : `${group.length} saved ${group.length === 1 ? 'attempt' : 'attempts'}`;
            card.append(label, value, meta);
            area.append(card);
            area.append(recordsTable(group, columns, groupTitle(key) + ' records', group[0]?.unit === '/ 100', { cohort: metricCohort, targetId, medal: r => r.status === 'finished' }));
        }
        if (!keys.length) {
            const empty = document.createElement('p');
            empty.className = 'rb-empty';
            empty.textContent = history ? 'No earlier runs saved.' : 'No runs saved for this course yet.';
            area.append(empty);
        }
        targetId = undefined;
    }
    filter.onchange = () => { selected = filter.value; render(); filter.focus(); };
    dialog.append(header, context, filter, current, area);
    if (historical.size || legacy.length)
        dialog.append(archive);
    if (scope === 'surface:moon' && (!activity || activity.startsWith('Moon Golf'))) {
        const stats = document.createElement('button');
        stats.textContent = 'Golf statistics · every shot';
        stats.onclick = () => openActivityStats(true);
        dialog.append(stats);
    }
    const note = document.createElement('p');
    note.className = 'special-record-note';
    note.textContent = 'Highlighted stats are bests on the same course and rules. Only completed runs qualify.';
    dialog.append(note);
    dialog.addEventListener('close', () => { dialog.remove(); if (focus?.isConnected)
        focus.focus(); });
    for (const event of ['keydown', 'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend'])
        dialog.addEventListener(event, e => e.stopPropagation());
    document.body.append(dialog);
    render();
    dialog.showModal();
    close.focus();
    return dialog;
}
return openSpecialRunRecords;
})(c,l,i,n,s,o,a,t,r,e)(...__astraArguments);}export{u as t};