import {activityButtonRecord as __notesActivityRecord} from './jupiter-cloud-20261201-0ce3fe874a11-172.js';
const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./slalom-catalog-B1XTcAdv.js","./rolldown-runtime-BJX4KsWX.js"])))=>i.map(i=>d[i]);
import{r as e}from"./rolldown-runtime-BJX4KsWX.js";import{t}from"./preload-helper-DYl5dUZ5.js";import{t as n}from"./popupFrame-B59ymCBC.js";import{n as r,t as i}from"./saturn-random-20261202-2529bfd79ceb-115.js";import{n as a}from"./jupiter-cloud-20261201-0ce3fe874a11-06.js";var o=e({activityButtons:()=>u,openActivityChoices:()=>d,openUnlockInfo:()=>c}),s=()=>new a(localStorage).load();function c(e){let t=document.activeElement,r=document.createElement(`dialog`);r.className=`activity-dialog`,r.setAttribute(`aria-label`,`Unlock requirements`);let i=document.createElement(`h2`);i.textContent=`🔒 Locked`;let a=document.createElement(`button`);a.textContent=`×`,a.setAttribute(`aria-label`,`Close unlock requirements`),a.className=`activity-close astra-close`,a.onclick=()=>r.close();let o=document.createElement(`p`);o.textContent=e.message,r.append(a,i,o);let s=document.createElement(`ul`);for(let t of e.goals){let e=document.createElement(`li`),n=document.createElement(`span`),r=document.createElement(`strong`);e.className=t.complete??(t.score!==void 0&&(t.lower?t.score<=t.target:t.score>=t.target))?`goal-complete`:`goal-incomplete`,n.textContent=t.label,r.textContent=t.complete===void 0?t.score===void 0?`—`:`${Number(t.score.toFixed(1))}${t.lower?` strokes`:` / 100`}`:t.complete?`Complete`:`Not complete`,e.append(n,r),s.append(e)}return r.append(s),r.onclick=e=>{if(e.target===r){let t=r.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&r.close()}},r.onclose=()=>{r.remove(),t?.isConnected&&t.focus()},r.onkeydown=e=>e.stopPropagation(),document.body.append(r),n(r),r.showModal(),a.focus(),r}function l(e,r){if(e.activity!==`slalom`){r(e);return}let i=document.createElement(`dialog`);i.className=`activity-dialog`,i.setAttribute(`aria-label`,`Choose slalom course`);let a=document.createElement(`h2`);a.textContent=`Slalom`;let o=document.createElement(`button`);o.textContent=`×`,o.className=`activity-close astra-close`,o.setAttribute(`aria-label`,`Close slalom courses`),o.onclick=()=>i.close(),i.append(o,a);let s=document.createElement(`div`);s.className=`activity-choices`,i.append(s),t(async()=>{let{RELEASED_SLALOM_COURSES:e}=await import(`./slalom-catalog-B1XTcAdv.js`).then(e=>e.a);return{RELEASED_SLALOM_COURSES:e}},__vite__mapDeps([0,1]),import.meta.url).then(({RELEASED_SLALOM_COURSES:t})=>{for(let n of t){let t=document.createElement(`button`);t.textContent=n.name,t.onclick=()=>{i.close(),r({...e,activity:n.id})},s.append(t)}}),i.onclose=()=>i.remove(),i.onclick=e=>{if(e.target===i){let t=i.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&i.close()}},document.body.append(i),n(i),i.showModal()}function u(...args){return ((ACTIVITY_HOMES,activityGate,saves,openUnlockInfo,launchChoice,activityButtonRecord)=>{function activityButtons(host, ref, launch) {
    host.replaceChildren();
    for (const action of ACTIVITY_HOMES[ref] ?? []) {
        const gate = activityGate(action.gate, saves(), localStorage), button = document.createElement('button');
        button.className = 'vs-play activity-choice';
        button.dataset.activityId = action.id;
        if (action.planned) {
            button.textContent = action.name;
            button.disabled = true;
            host.append(button);
            continue;
        }
        const label = document.createElement('span');
        label.className = 'activity-label';
        label.textContent = gate.unlocked ? action.name : '🔒 Locked';
        button.append(label);
        if (gate.unlocked) {
            const record = activityButtonRecord(ref, action, saves(), localStorage);
            if (record) {
                const score = document.createElement('small');
                score.className = 'activity-best';
                score.textContent = record;
                button.append(score);
            }
        }
        if (!gate.unlocked) {
            const info = document.createElement('span');
            info.className = 'activity-info';
            info.textContent = 'ⓘ';
            info.setAttribute('aria-hidden', 'true');
            button.append(info);
            button.setAttribute('aria-label', 'Locked · Unlock requirements');
        }
        button.onclick = () => { const current = activityGate(action.gate, saves(), localStorage); if (!current.unlocked) {
            openUnlockInfo(current);
            return;
        } launchChoice(action, launch); };
        host.append(button);
    }
};return activityButtons})(i,r,s,c,l,__notesActivityRecord)(...args)}function d(e,t){let r=document.activeElement,i=document.createElement(`dialog`);i.className=`activity-dialog`,i.setAttribute(`aria-label`,`Choose activity`);let a=document.createElement(`h2`);a.textContent=`Choose activity`;let o=document.createElement(`button`);o.textContent=`×`,o.className=`activity-close astra-close`,o.setAttribute(`aria-label`,`Close activities`),o.onclick=()=>i.close();let s=document.createElement(`div`);return s.className=`activity-choices`,u(s,e,e=>{i.close(),t(e)}),i.append(o,a,s),i.onclick=e=>{if(e.target===i){let t=i.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&i.close()}},i.onclose=()=>{i.remove(),r?.isConnected&&r.focus()},i.onkeydown=e=>e.stopPropagation(),document.body.append(i),n(i),i.showModal(),i}export{c as i,o as n,d as r,u as t};