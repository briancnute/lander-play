export const GRAPHICS_QUALITY_KEY = 'astra.exploration.graphics.v1';
/** A separate preference: opening exploration never repairs or migrates saved data. */
export function readGraphicsQuality(storage) {
    try {
        return (storage ?? globalThis.localStorage).getItem(GRAPHICS_QUALITY_KEY) === 'performance'
            ? 'performance' : 'balanced';
    }
    catch {
        return 'balanced';
    }
}
export function writeGraphicsQuality(mode, storage) {
    if (mode !== 'balanced' && mode !== 'performance')
        return false;
    try {
        (storage ?? globalThis.localStorage).setItem(GRAPHICS_QUALITY_KEY, mode);
        return true;
    }
    catch {
        return false;
    }
}
export function graphicsProfile(mode, device) {
    const ratio = Number.isFinite(device.pixelRatio) && device.pixelRatio > 0 ? device.pixelRatio : 1;
    const performance = mode === 'performance';
    return {
        pixelRatio: Math.min(ratio, performance ? 1 : device.coarsePointer ? 1.5 : 1.75),
        shadows: !performance,
        shadowMapSize: performance ? 0 : device.coarsePointer ? 1024 : 2048,
    };
}
function currentDevice() {
    return {
        pixelRatio: globalThis.devicePixelRatio ?? 1,
        coarsePointer: typeof matchMedia === 'function' && matchMedia('(pointer:coarse)').matches,
    };
}
/** Re-evaluate on resize; retain existing GPU targets when their budget is unchanged. */
export function applyGraphicsQuality(renderer, sun, mode, device = currentDevice()) {
    const profile = graphicsProfile(mode, device), shadow = sun.shadow;
    const resized = profile.shadows &&
        (shadow.mapSize.x !== profile.shadowMapSize || shadow.mapSize.y !== profile.shadowMapSize);
    const changed = renderer.shadowMap.enabled !== profile.shadows || sun.castShadow !== profile.shadows;
    if (!profile.shadows || resized) {
        // Three allocates a different-sized target only when the old one is absent.
        shadow.map?.dispose();
        if (shadow.mapPass !== shadow.map)
            shadow.mapPass?.dispose();
        shadow.map = null;
        shadow.mapPass = null;
    }
    if (resized)
        shadow.mapSize.set(profile.shadowMapSize, profile.shadowMapSize);
    renderer.shadowMap.enabled = profile.shadows;
    // Also change the light's shadow membership so Three refreshes cached shaders.
    sun.castShadow = profile.shadows;
    if (profile.shadows && (changed || resized || !shadow.map)) {
        shadow.needsUpdate = true;
        renderer.shadowMap.needsUpdate = true;
    }
    if (renderer.getPixelRatio() !== profile.pixelRatio)
        renderer.setPixelRatio(profile.pixelRatio);
    return profile;
}



export function mountGraphicsSettings(initial, apply) {
    const controls = document.querySelector('#pause-ride .ride-controls');
    if (!controls)
        return;
    const row = document.createElement('div');
    row.className = 'exploration-graphics';
    row.innerHTML = `<label for="exploration-graphics-quality"><span>Graphics</span><select id="exploration-graphics-quality" aria-describedby="exploration-graphics-scope exploration-graphics-status"><option value="balanced">Balanced</option><option value="performance">Performance</option></select></label><p id="exploration-graphics-scope" class="exploration-graphics-note">Shared by Apollo, Jezero and Mount Sharp.</p><p id="exploration-graphics-status" class="exploration-graphics-status" role="status" hidden></p>`;
    const select = row.querySelector('select');
    const status = row.querySelector('[role="status"]');
    select.value = initial;
    select.addEventListener('change', () => {
        const mode = select.value;
        if (mode !== 'balanced' && mode !== 'performance')
            return;
        apply(mode);
        const saved = writeGraphicsQuality(mode);
        status.textContent = saved ? '' : 'For this visit only.';
        status.hidden = saved;
    });
    controls.before(row);
}
