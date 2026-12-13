// quest-app.js - only when opened as the Meta Quest app (start URL ?app=quest):
// skip the 2D intro frames and go straight into VR, like a native Quest app.
// In the normal website nothing changes.
(function () {
    if (!/[?&]app=quest\b/.test(location.search)) return;
    document.documentElement.classList.add('quest-app');
    var tries = 0;
    function tick() {
        tries++;
        var app = window.pc && pc.app;
        // click through the intro frames as they appear (NEXT, NEXT, START)
        var b = document.querySelector('.ls-btn');
        if (b && b.offsetParent && !(app && app.introDone)) b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
        var cc = app && app.root && app.root.findByName('Character Controller');
        var vm = cc && cc.script && cc.script.vrMode;
        if (vm && vm.xrOk && !vm.mode && app.xr && !app.xr.active) {
            vm.enter();                    // the Quest app launch counts as the user's gesture
            setTimeout(tick, 2500);        // check again: retry if the session did not start
            return;
        }
        if (vm && vm.mode === 'xr') return;
        if (tries < 600) setTimeout(tick, 200);
    }
    tick();
})();
