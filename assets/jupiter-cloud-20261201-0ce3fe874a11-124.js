const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./jupiter-cloud-20261201-0ce3fe874a11-206.js","./rolldown-runtime-BJX4KsWX.js","./jupiter-cloud-20261201-0ce3fe874a11-205.js","./jezero-name-20261125-d6c68ee87412.js","./preload-helper-DYl5dUZ5.js","./jupiter-cloud-20261201-0ce3fe874a11-80.js","./moonFlightSites-CMv6d5Vd.js","./jupiter-cloud-20261201-0ce3fe874a11-208.js","./earthUnderwater-DGUZt5-p.js","./explorationMoment-CNFyRlf8.js","./displayPreferences-CHsmsYHS.js","./craftAppearance-DsifwKBm.js","./three.module-CakcQCxV.js","./jupiter-cloud-20261201-0ce3fe874a11-207.js","./tuning-7l_0oP-o.js","./craft-vWZzqTEs.js","./pixelCraft-DoXEQVVe.js"])))=>i.map(i=>d[i]);
import{r as e}from"./rolldown-runtime-BJX4KsWX.js";import{t}from"./preload-helper-DYl5dUZ5.js";import{a as n,i as r,r as i,t as a}from"./jezero-name-20261125-d6c68ee87412.js";import{a as o,i as s,o as c,r as l,s as u,t as d}from"./jupiter-cloud-20261201-0ce3fe874a11-205.js";import{n as f}from"./craftAppearance-DsifwKBm.js";import{r as p}from"./jupiter-cloud-20261201-0ce3fe874a11-149.js";import{t as m}from"./jupiter-cloud-20261201-0ce3fe874a11-223.js";import{n as h,r as g,t as _}from"./jupiter-cloud-20261201-0ce3fe874a11-202.js";import{d as v,f as y,h as b,m as x,p as S,u as C}from"./jupiter-cloud-20261201-0ce3fe874a11-238.js";var w=e({equipmentDescription:()=>A,equipmentDots:()=>j,equipmentText:()=>k,flightEquipmentSummary:()=>M,openFlightCraftEditor:()=>N,openHangarWorkshop:()=>P});function T(e,t){let n=p(e,t===`crg`?`shk`:t);if(n.includes(`land`)&&!n.includes(`collect`))return`lander`;if(n.includes(`collect`)&&!n.includes(`land`))return`collector`;if(e===`moon`&&t===`trq`)return`lander`}var E=new Map,D=Promise.resolve();function O(e,n=!1,r=!1){let i=JSON.stringify([e,n,r]),a=E.get(i);return a||(a=D.then(async()=>{let{craftPreview:i}=await t(async()=>{let{craftPreview:e}=await import(`./jupiter-cloud-20261201-0ce3fe874a11-206.js`).then(e=>e.n);return{craftPreview:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]),import.meta.url),a=i(n,r);try{return a.draw(e.face,e.accent,e.badge),a.snapshot()}finally{a.dispose()}}),D=a.then(()=>{},()=>{}),E.set(i,a)),a}function k(e,t){let n=h(localStorage,e,u(e,t)),r=m(e,n.drive,n.tuning);return T(e,t)===`lander`?`Low ${(r.thrustAccel[0]/r.gravity).toFixed(1)}g · Med ${(r.thrustAccel[1]/r.gravity).toFixed(1)}g · Turn Lander ${S[b(n.tuning?.turn??1)]}`:T(e,t)===`collector`?`Low ${(r.thrustAccel[0]/r.gravity).toFixed(1)}g · Med ${(r.thrustAccel[1]/r.gravity).toFixed(1)}g · Collect ${(r.thrustAccel[2]/r.gravity).toFixed(1)}g · Turn Collector ${S[b(n.tuning?.collectorTurn??n.tuning?.turn??1)]}`:`Low ${(r.thrustAccel[0]/r.gravity).toFixed(1)}g · Med ${(r.thrustAccel[1]/r.gravity).toFixed(1)}g · Collect ${(r.thrustAccel[2]/r.gravity).toFixed(1)}g · Turn Lander ${S[b(n.tuning?.turn??1)]} / Collector ${S[b(n.tuning?.collectorTurn??n.tuning?.turn??1)]}`}function A(e,t){let n=document.createDocumentFragment(),r=k(e,t),i=h(localStorage,e,u(e,t)).tuning;n.append(r.split(` · Turn `)[0]);let a=document.createElement(`span`);a.className=`equipment-turn-summary`;for(let[n,r]of[[`Lander`,i?.turn??1],[`Collector`,i?.collectorTurn??i?.turn??1]]){if(T(e,t)===`lander`&&n===`Collector`||T(e,t)===`collector`&&n===`Lander`)continue;a.childNodes.length&&a.append(` · `),a.append(`${n} turn `);let i=b(r),o=document.createElement(`span`);o.textContent=S[i],o.style.color=y[i],a.append(o)}return n.append(a),n}function j(e,t){let n=h(localStorage,e,u(e,t)).tuning,r=document.createElement(`span`);r.className=`equipment-dot-columns`;for(let[i,a]of[[`Power`,[[`Lo`,n?.power[0]??1,C],[`Med`,n?.power[1]??1,v],[`Collect`,n?.power[2]??1,v]]],[`Rotate`,[[`Lander`,n?.turn??1,null],[`Collector`,n?.collectorTurn??n?.turn??1,null]]]]){let n=document.createElement(`span`);n.className=`equipment-dot-column`;let o=document.createElement(`span`);o.className=`equipment-dot-heading`,o.textContent=i,n.append(o);for(let[r,o,s]of a){if(T(e,t)===`lander`&&(r===`Collect`||r===`Collector`)||T(e,t)===`collector`&&r===`Lander`)continue;let a=s?s.reduce((e,t,n)=>Math.abs(t-o)<Math.abs(s[e]-o)?n:e,0):b(o),c=document.createElement(`span`);c.className=`equipment-dot-row`,c.setAttribute(`aria-label`,`${i} ${r}: ${a+1} of 5${a===2?` (default)`:``}`),c.title=c.getAttribute(`aria-label`),c.style.setProperty(`--dot-color`,y[a]);let l=document.createElement(`span`);l.textContent=r;let u=document.createElement(`span`);u.className=`equipment-dots`,u.setAttribute(`aria-hidden`,`true`);for(let e=0;e<5;e++){let t=document.createElement(`i`);t.className=e<=a?`filled`:``,u.append(t)}c.append(l,u),n.append(c)}r.append(n)}return r}function M(...__astraArguments){return ((APPEARANCE_CHANGED,CRAFT_NAMES,GLOBAL_APPEARANCE_KEY,equipmentDescription,equipmentDots,flightCraftName,modernFlightSite,openFlightCraftEditor,readFlightAppearance,sharedFlightSetupKey,thumbnail)=>{
function flightEquipmentSummary(world, site, onEdit, pixel = world === 'earth' && modernFlightSite(world, site) === 'mtm', compact = false, appearanceOnly = false, tightPreview = false) {
    const root = document.createElement('div');
    root.className = 'flight-equipment-summary' + (compact ? ' equipment-compact' : '');
    const img = document.createElement('img');
    img.alt = 'Selected craft';
    const info = document.createElement('span'), ownership = document.createElement('span'), name = document.createElement('b'), power = document.createElement('small'), edit = document.createElement('button');
    ownership.className = 'equipment-ownership';
    edit.type = 'button';
    edit.textContent = 'Edit craft';
    info.append(ownership, name, power);
    root.append(img, info, edit);
    const refresh = () => {
        const a = readFlightAppearance(world, site);
        ownership.textContent = a.source === 'planet' ? 'World default' : 'Your flight craft';
        name.textContent = a.source === 'planet' ? CRAFT_NAMES[a.face] : flightCraftName(a) || CRAFT_NAMES[a.face];
        img.alt = name.textContent;
        const fixed = world === 'saturn' && site === 'moons' ? 'Titan · Fixed handling' : world === 'uranus' && site === 'miranda' ? 'Miranda · Fixed handling' : 'Appearance only · Fixed handling';
        power.replaceChildren(appearanceOnly ? fixed : compact ? equipmentDots(world, site) : equipmentDescription(world, site));
        void thumbnail(a, pixel, tightPreview).then(url => { if (root.isConnected)
            img.src = url; }).catch(() => { img.alt = name.textContent || 'Selected craft'; });
    };
    edit.onclick = () => onEdit ? onEdit() : void openFlightCraftEditor(world, site, { onChange: refresh, onClose: refresh, pixel, appearanceOnly });
    const changed = (event) => { if (event instanceof StorageEvent && event.key !== null && ![GLOBAL_APPEARANCE_KEY, sharedFlightSetupKey(world, modernFlightSite(world, site)), sharedFlightSetupKey(world)].includes(event.key))
        return; if (!root.isConnected) {
        window.removeEventListener(APPEARANCE_CHANGED, changed);
        window.removeEventListener('storage', changed);
        return;
    } refresh(); };
    window.addEventListener(APPEARANCE_CHANGED, changed);
    window.addEventListener('storage', changed);
    refresh();
    return root;
}
return flightEquipmentSummary;
})(d,f,"astra.flightAppearance.v1",A,j,s,u,N,o,g,O)(...__astraArguments);}function N(...__astraArguments){return ((CRAFT_NAMES,craftMode,defaultFlightAppearance,flightCraftName,initializeWorkshopFleet,loadCraftPreview,modernFlightSite,openHangarWorkshop,prepareWorkshopFlight,readFlightAppearance,readWorkshopFleet,saveFlightAppearance,saveSharedFlightSetup,sharedFlightSetup,sharedFlightTuningEditor)=>{
async function openFlightCraftEditor(world, site, options = {}) {
    site = modernFlightSite(world, site);
    const pixel = options.pixel ?? (world === 'earth' && site === 'mtm'), dialog = document.createElement('dialog');
    dialog.className = 'flight-craft-editor';
    dialog.setAttribute('aria-label', 'Edit craft');
    dialog.innerHTML = '<div class="craft-editor-heading"><strong>Your flight craft</strong><div><button data-cancel>Cancel</button><button data-done>Done</button></div></div><div class="equipment-preview" aria-label="Selected craft"></div><p class="equipment-name"></p><p class="equipment-scope">Appearance shared across compatible flights.</p><div class="equipment-appearance craft-choice-row"><button data-default></button><div class="custom-craft-choice"><button data-custom>Choose from your fleet</button><button data-change hidden>Change</button></div></div><details class="equipment-use"><summary>Where can I fly it?</summary><p>Lander and Collector on every world, plus Titan and Miranda. Venus’s Through the Veil has its own craft choice. Other activities use their own vehicles.</p><p>Saved designs change your ship’s appearance. Editing a design in Hangar leaves your current flight version intact; choose it again to use the update.</p></details><div class="equipment-tuning"></div><p class="equipment-status" role="status"></p>';
    document.body.append(dialog);
    dialog.showModal();
    let a = readFlightAppearance(world, site), custom = a.source === 'custom' ? a : undefined, preview, closed = false, version = 0;
    const setup = sharedFlightSetup(localStorage, world, site);
    let tuningValue = setup.tuning, tuningChanged = false;
    const status = dialog.querySelector('.equipment-status'), done = dialog.querySelector('[data-done]'), standard = dialog.querySelector('[data-default]'), customButton = dialog.querySelector('[data-custom]'), change = dialog.querySelector('[data-change]');
    standard.textContent = 'World defaults';
    const close = () => { if (closed)
        return; closed = true; preview?.dispose(); dialog.close(); dialog.remove(); options.onClose?.(); };
    dialog.querySelector('[data-cancel]').onclick = close;
    dialog.addEventListener('keydown', e => e.stopPropagation());
    dialog.oncancel = e => { e.preventDefault(); close(); };
    const update = () => { dialog.querySelector('.equipment-name').textContent = a.source === 'planet' ? 'World default · ' + CRAFT_NAMES[a.face] : flightCraftName(a) || CRAFT_NAMES[a.face]; dialog.querySelector('.equipment-scope').textContent = a.source === 'planet' ? 'Each world uses its default craft.' : 'Your craft follows you across compatible flights.'; preview?.draw(a.face, a.accent, a.badge, a.workshop); standard.setAttribute('aria-pressed', String(a.source === 'planet')); customButton.setAttribute('aria-pressed', String(a.source === 'custom')); customButton.textContent = custom ? (flightCraftName(custom) || CRAFT_NAMES[custom.face]) : 'Choose from your fleet'; change.hidden = !custom; };
    const select = async (id) => { const request = ++version; done.disabled = true; status.textContent = ''; try {
        const design = readWorkshopFleet().find(d => d.id === id);
        if (!design)
            throw Error('Missing craft');
        const next = { ...a, source: 'custom', face: 'workshop', workshop: await prepareWorkshopFlight(design) };
        if (closed || request !== version)
            return;
        a = next;
        custom = next;
        update();
    }
    catch {
        if (!closed)
            status.textContent = 'Could not load this craft. Please choose again.';
    }
    finally {
        if (request === version)
            done.disabled = false;
    } };
    const choose = (trigger) => { trigger.focus({ preventScroll: true }); openHangarWorkshop('OK', undefined, custom?.workshop?.id, { onSelect: id => void select(id) }); };
    standard.onclick = () => { version++; done.disabled = false; a = defaultFlightAppearance(world); status.textContent = ''; update(); };
    customButton.onclick = () => { if (custom) {
        version++;
        done.disabled = false;
        a = custom;
        update();
    }
    else
        choose(customButton); };
    change.onclick = () => choose(change);
    done.onclick = () => { if (options.locked) {
        close();
        return;
    } try {
        if (tuningChanged)
            saveSharedFlightSetup(localStorage, world, site, { ...setup, drive: 'standard', tuning: tuningValue });
        saveFlightAppearance(world, site, a);
        options.onChange?.();
        close();
    }
    catch {
        status.textContent = 'Could not save on this device. Please try again.';
    } };
    standard.disabled = customButton.disabled = change.disabled = !!options.locked;
    void initializeWorkshopFleet().catch(() => { if (!closed)
        status.textContent = 'Could not load all saved craft on this device.'; });
    const tuningRoot = dialog.querySelector('.equipment-tuning'), tuningTitle = document.createElement('p');
    tuningTitle.className = 'equipment-tuning-title';
    tuningTitle.textContent = options.appearanceOnly ? 'This activity has fixed handling.' : 'Power & turning · This level only';
    tuningRoot.append(tuningTitle);
    if (!options.appearanceOnly) {
        const tuning = sharedFlightTuningEditor(setup.tuning, value => { tuningValue = value; tuningChanged = true; }, world, craftMode(world, site));
        tuningRoot.append(tuning);
        if (options.locked) {
            tuning.querySelectorAll('button').forEach(b => b.disabled = true);
            status.textContent = 'Power can be changed between runs.';
        }
    }
    update();
    try {
        const { craftPreview } = await loadCraftPreview();
        if (closed)
            return;
        preview = craftPreview(pixel);
        dialog.querySelector('.equipment-preview').append(preview.canvas);
        update();
        preview.spin(() => dialog.open);
    }
    catch {
        status.textContent = 'Craft preview unavailable.';
    }
    return { close };
}
return openFlightCraftEditor;
})(f,T,l,s,a,()=>(t(async()=>{let{craftPreview:e}=await import(`./jupiter-cloud-20261201-0ce3fe874a11-206.js`).then(e=>e.n);return{craftPreview:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]),import.meta.url)),u,P,i,o,r,c,_,h,x)(...__astraArguments);}function P(...__astraArguments){return ((APPEARANCE_CHANGED,CRAFT_NAMES,GLOBAL_APPEARANCE_KEY,defaultFlightAppearance,flightCraftName,prepareWorkshopFlight,readFlightAppearance,readWorkshopFleet,saveFlightAppearance,workshopPageUrl)=>{
function openHangarWorkshop(label = 'Back to Astra', onClose, craftId, picker) {
    const focused = document.activeElement, workshop = document.createElement('dialog'), frame = document.createElement('iframe'), done = document.createElement('button');
    workshop.className = 'craft-workshop-dialog';
    workshop.setAttribute('aria-label', 'Hangar workshop');
    done.textContent = label;
    frame.title = 'Hangar workshop';
    const url = new URL(workshopPageUrl());
    url.searchParams.set('embedded', '1');
    if (picker)
        url.searchParams.set('picker', '1');
    else
        url.searchParams.set('equip', '1');
    if (craftId)
        url.searchParams.set('craft', craftId);
    frame.src = url.href;
    let workshopPort, closed = false, equipping = false, equipVersion = 0;
    done.disabled = true;
    done.hidden = true;
    const flightState = (error = '') => { if (picker || closed)
        return; const current = readFlightAppearance('earth', ''); workshopPort?.postMessage({ type: 'astra-workshop-flight', source: current.source === 'planet' ? 'planet' : 'custom', name: current.source === 'planet' ? 'World defaults' : flightCraftName(current) || CRAFT_NAMES[current.face], id: current.workshop?.id, busy: equipping, error }); };
    const changed = (event) => { if (event instanceof StorageEvent && event.key !== null && event.key !== GLOBAL_APPEARANCE_KEY)
        return; flightState(); };
    const equip = async (id) => {
        if (picker || closed || equipping)
            return;
        const request = ++equipVersion;
        equipping = true;
        flightState();
        try {
            let selected = defaultFlightAppearance('earth');
            if (id !== undefined) {
                const design = readWorkshopFleet().find(value => value.id === id);
                if (!design || design.base === 'car')
                    throw Error('Unavailable craft');
                const snapshot = await prepareWorkshopFlight(design);
                selected = { ...readFlightAppearance('earth', ''), source: 'custom', face: 'workshop', workshop: snapshot };
            }
            if (closed || request !== equipVersion)
                return;
            saveFlightAppearance('earth', '', selected);
            equipping = false;
            flightState();
        }
        catch {
            if (!closed && request === equipVersion) {
                equipping = false;
                flightState('Could not change your flight craft. Your previous selection is still in use.');
            }
        }
    };
    const announce = (open) => { if (parent !== window)
        parent.postMessage({ type: 'astra-visual', action: 'workshop-overlay', ref: open }, location.origin); };
    const back = () => { if (closed)
        return; closed = true; equipVersion++; announce(false); workshopPort?.close(); window.removeEventListener('message', message); window.removeEventListener(APPEARANCE_CHANGED, changed); window.removeEventListener('storage', changed); workshop.close(); workshop.remove(); focused?.isConnected && focused.focus(); onClose?.(); };
    const message = (event) => {
        if (event.origin !== location.origin || event.source !== frame.contentWindow)
            return;
        if (event.data?.type === 'astra-workshop-ready' && event.ports[0]) {
            workshopPort?.close();
            workshopPort = event.ports[0];
            done.disabled = false;
            flightState();
        }
        if (event.data?.type === 'astra-workshop-equip' && typeof event.data.craftId === 'string')
            void equip(event.data.craftId);
        if (event.data?.type === 'astra-workshop-default')
            void equip();
        if (event.data?.type === 'astra-workshop-exit') {
            if (picker && typeof event.data.craftId === 'string')
                picker.onSelect(event.data.craftId);
            back();
        }
        if (event.data?.type === 'astra-workshop-view') {
            const fleet = event.data.view === 'fleet';
            workshop.classList.toggle('craft-picker-compact', fleet);
            done.hidden = true;
            if (picker)
                done.textContent = 'My Craft';
            if (fleet && Number.isFinite(event.data.height))
                frame.style.height = `${Math.min(event.data.height + 8, window.innerHeight - 40)}px`;
            else
                frame.style.height = '';
        }
    };
    window.addEventListener('message', message);
    window.addEventListener(APPEARANCE_CHANGED, changed);
    window.addEventListener('storage', changed);
    done.onclick = () => workshopPort?.postMessage({ type: 'astra-workshop-request-exit' });
    workshop.oncancel = event => { event.preventDefault(); done.click(); };
    workshop.append(done, frame);
    document.body.append(workshop);
    workshop.showModal();
    announce(true);
}
return openHangarWorkshop;
})(d,f,"astra.flightAppearance.v1",l,s,i,o,r,c,n)(...__astraArguments);}export{N as i,M as n,w as r,A as t};