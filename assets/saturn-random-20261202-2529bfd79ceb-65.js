const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./saturn-random-20261202-2529bfd79ceb-61.js","./rolldown-runtime-BJX4KsWX.js","./three.module-D6cqEQlx.js","./saturn-random-20261202-2529bfd79ceb-28.js","./saturn-random-20261202-2529bfd79ceb-104.js","./saturn-random-20261202-2529bfd79ceb-25.js","./saturn-random-20261202-2529bfd79ceb-39.js","./saturn-random-20261202-2529bfd79ceb-01.js","./saturn-random-20261202-2529bfd79ceb-29.js","./jupiterIoTraverse-2g3Df9LH.css","./saturn-random-20261202-2529bfd79ceb-70.js"])))=>i.map(i=>d[i]);
import{_ as e,b as t,g as n,m as r,t as i,u as a,v as o}from"./saturn-random-20261202-2529bfd79ceb-28.js";import{r as s}from"./saturn-random-20261202-2529bfd79ceb-86.js";import{c}from"./saturn-random-20261202-2529bfd79ceb-39.js";import{t as l}from"./saturn-random-20261202-2529bfd79ceb-29.js";import{C as u,S as d,T as f,b as p,d as m,f as h,h as g,m as _,p as v,u as y,v as b,x}from"./saturn-random-20261202-2529bfd79ceb-25.js";var S=e=>`astra.mercuryActivitySetup.${e}.v1`,C={drive:`standard`,environment:!0};function w(e){return typeof e==`object`&&e&&!Array.isArray(e)?e:{}}function T(e,t){try{return w(JSON.parse(e?.getItem(t)||`{}`))}catch{return{}}}function E(e,t){let n=w(e);return{...c(n.tuning)?{tuning:c(n.tuning)}:{},drive:n.drive===`standard`||n.drive===`overpower`?n.drive:t.drive,environment:typeof n.environment==`boolean`?n.environment:t.environment}}function D(e,t,n){let r=E(T(e,f(`mercury`,!0,t)),C);return E(T(e,S(t))[n],r)}var O=C,k=(e,t)=>`astra.flightActivitySetup.${e}.${t}.v1`;function A(e,t,n,r){if(t===`mercury`)return D(e,n,r);try{let i=JSON.parse(e?.getItem(k(t,n))||`{}`)?.[r];return{drive:i?.drive===`overpower`?`overpower`:`standard`,environment:i?.environment!==!1,...c(i?.tuning)?{tuning:c(i.tuning)}:{}}}catch{return{...O}}}var j=(e,t)=>t?`astra.levelFlightSetup.${e}.${i(e,t)}.v1`:`astra.planetFlightSetup.${e}.v1`,M=(e,t)=>`astra.sharedFlightSetup.${e}.${t}.v1`;function N(e){if(e.drive!==`overpower`)return e;let t=e.tuning??{power:[1,1,1],turn:1};return{...e,drive:`standard`,tuning:{...t,power:[t.power[0],Math.min(3,t.power[1]*2),Math.min(3,t.power[2]*2)]}}}function P(e,t){try{return JSON.parse(e?.getItem(t)||`null`)}catch{return null}}function F(e){if(!(!e||![`standard`,`overpower`].includes(e.drive)||typeof e.environment!=`boolean`))return N({drive:e.drive,environment:e.environment,...c(e.tuning)?{tuning:c(e.tuning)}:{}})}function I(e,t,n,r){let a=F(P(e,j(t,n))),o=a??F(P(e,j(t))),s=[...new Set([i(t,n),n])];if(!o){for(let n of s)if(o=F(P(e,M(t,n))),o)break}if(!o)for(let n of s){if(!(t===`mercury`?[S(n),f(t,!0,n)]:[k(t,n)]).some(t=>{let n=P(e,t);return F(n)||F(n?.lander)||F(n?.collector)}))continue;let r=A(e,t,n,`lander`),i=A(e,t,n,`collector`);o=!r.tuning&&!i.tuning?N(r):N({...r,tuning:{power:[r.tuning?.power[0]??1,r.tuning?.power[1]??1,i.tuning?.power[2]??1],turn:r.tuning?.turn??1}});break}return o??(o={drive:`standard`,environment:!0}),{...o,tuning:{power:o.tuning?.power??[1,1,1],turn:a?.tuning?.turn??.4,collectorTurn:a?.tuning?.collectorTurn??1.25}}}function L(e,t,n,r){r=N(r);let i=c(r.tuning);e.setItem(j(t,n),JSON.stringify({drive:r.drive===`overpower`?`overpower`:`standard`,environment:r.environment!==!1,...i?{tuning:i}:{}}))}function R(e,t){let n=s(e,t===`crg`?`shk`:t);if(n.includes(`land`)&&!n.includes(`collect`))return`lander`;if(n.includes(`collect`)&&!n.includes(`land`))return`collector`;if(e===`moon`&&t===`trq`)return`lander`}var z=new Map,B=Promise.resolve();function V(e,n=!1,r=!1){let i=JSON.stringify([e,n,r]),a=z.get(i);return a||(a=B.then(async()=>{let{craftPreview:i}=await t(async()=>{let{craftPreview:e}=await import(`./saturn-random-20261202-2529bfd79ceb-61.js`).then(e=>e.n);return{craftPreview:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10]),import.meta.url),a=i(n,r);try{return a.draw(e.face,e.accent,e.badge,e.workshop),a.snapshot()}finally{a.dispose()}}),B=a.then(()=>{},()=>{}),z.set(i,a)),a}function H(e,t){let n=I(localStorage,e,i(e,t)),r=l(e,n.drive,n.tuning);return R(e,t)===`lander`?`Low ${(r.thrustAccel[0]/r.gravity).toFixed(1)}g · Med ${(r.thrustAccel[1]/r.gravity).toFixed(1)}g · Turn Lander ${v[g(n.tuning?.turn??1)]}`:R(e,t)===`collector`?`Low ${(r.thrustAccel[0]/r.gravity).toFixed(1)}g · Med ${(r.thrustAccel[1]/r.gravity).toFixed(1)}g · Collect ${(r.thrustAccel[2]/r.gravity).toFixed(1)}g · Turn Collector ${v[g(n.tuning?.collectorTurn??n.tuning?.turn??1)]}`:`Low ${(r.thrustAccel[0]/r.gravity).toFixed(1)}g · Med ${(r.thrustAccel[1]/r.gravity).toFixed(1)}g · Collect ${(r.thrustAccel[2]/r.gravity).toFixed(1)}g · Turn Lander ${v[g(n.tuning?.turn??1)]} / Collector ${v[g(n.tuning?.collectorTurn??n.tuning?.turn??1)]}`}function U(e,t){let n=document.createDocumentFragment(),r=H(e,t),a=I(localStorage,e,i(e,t)).tuning;n.append(r.split(` · Turn `)[0]);let o=document.createElement(`span`);o.className=`equipment-turn-summary`;for(let[n,r]of[[`Lander`,a?.turn??1],[`Collector`,a?.collectorTurn??a?.turn??1]]){if(R(e,t)===`lander`&&n===`Collector`||R(e,t)===`collector`&&n===`Lander`)continue;o.childNodes.length&&o.append(` · `),o.append(`${n} turn `);let i=g(r),a=document.createElement(`span`);a.textContent=v[i],a.style.color=h[i],o.append(a)}return n.append(o),n}function W(e,t){let n=I(localStorage,e,i(e,t)).tuning,r=document.createElement(`span`);r.className=`equipment-dot-columns`;for(let[i,a]of[[`Power`,[[`Lo`,n?.power[0]??1,y],[`Med`,n?.power[1]??1,m],[`Collect`,n?.power[2]??1,m]]],[`Rotate`,[[`Lander`,n?.turn??1,null],[`Collector`,n?.collectorTurn??n?.turn??1,null]]]]){let n=document.createElement(`span`);n.className=`equipment-dot-column`;let o=document.createElement(`span`);o.className=`equipment-dot-heading`,o.textContent=i,n.append(o);for(let[r,o,s]of a){if(R(e,t)===`lander`&&(r===`Collect`||r===`Collector`)||R(e,t)===`collector`&&r===`Lander`)continue;let a=s?s.reduce((e,t,n)=>Math.abs(t-o)<Math.abs(s[e]-o)?n:e,0):g(o),c=document.createElement(`span`);c.className=`equipment-dot-row`,c.setAttribute(`aria-label`,`${i} ${r}: ${a+1} of 5${a===2?` (default)`:``}`),c.title=c.getAttribute(`aria-label`),c.style.setProperty(`--dot-color`,h[a]);let l=document.createElement(`span`);l.textContent=r;let u=document.createElement(`span`);u.className=`equipment-dots`,u.setAttribute(`aria-hidden`,`true`);for(let e=0;e<5;e++){let t=document.createElement(`i`);t.className=e<=a?`filled`:``,u.append(t)}c.append(l,u),n.append(c)}r.append(n)}return r}function G(...__astraArguments){return ((APPEARANCE_CHANGED,CRAFT_NAMES,GLOBAL_APPEARANCE_KEY,equipmentDescription,equipmentDots,flightCraftName,modernFlightSite,openFlightCraftEditor,readFlightAppearance,sharedFlightSetupKey,thumbnail)=>{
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
})(b,a,"astra.flightAppearance.v1",U,W,x,i,K,d,j,V)(...__astraArguments);}function K(...__astraArguments){return ((CRAFT_NAMES,craftMode,defaultFlightAppearance,flightCraftName,initializeWorkshopFleet,loadCraftPreview,modernFlightSite,openHangarWorkshop,prepareWorkshopFlight,readFlightAppearance,readWorkshopFleet,saveFlightAppearance,saveSharedFlightSetup,sharedFlightSetup,sharedFlightTuningEditor)=>{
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
})(a,R,p,x,r,()=>(t(async()=>{let{craftPreview:e}=await import(`./saturn-random-20261202-2529bfd79ceb-61.js`).then(e=>e.n);return{craftPreview:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10]),import.meta.url)),i,q,n,d,e,u,L,I,_)(...__astraArguments);}function q(...__astraArguments){return ((APPEARANCE_CHANGED,CRAFT_NAMES,GLOBAL_APPEARANCE_KEY,defaultFlightAppearance,flightCraftName,prepareWorkshopFlight,readFlightAppearance,readWorkshopFleet,saveFlightAppearance,workshopPageUrl)=>{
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
})(b,a,"astra.flightAppearance.v1",p,x,n,d,e,u,o)(...__astraArguments);}export{I as a,L as i,G as n,K as r,U as t};