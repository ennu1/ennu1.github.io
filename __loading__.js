// loading-screen.js – intro frames first (NEXT, NEXT, START) while the exhibition loads in the background,
// then a lime spinner with the percentage until it is ready (shown at least a moment, to settle in).
pc.script.createLoadingScreen(function (app) {
    var MIN_SPIN = 1500;
    var mm = function (q) { return !!(window.matchMedia && window.matchMedia(q).matches); };
    var isTouch = mm('(pointer: coarse)') || (!mm('(pointer: fine)') && navigator.maxTouchPoints > 0);
    var css = '' +
        '#ls-wrap{position:fixed;inset:0;background:#010101;z-index:1000;display:flex;align-items:center;justify-content:center;transition:opacity .6s;-webkit-user-select:none;user-select:none}' +
        '#ls-spin{display:flex;flex-direction:column;align-items:center;transition:opacity .3s}' +
        '#ls-ring{width:56px;height:56px;border-radius:50%;border:4px solid rgba(208,254,0,.18);border-top-color:#D0FE00;animation:ls-rot .9s linear infinite;box-sizing:border-box}' +
        '#ls-pct{margin-top:16px;color:#D0FE00;font:600 13px/1 sans-serif;letter-spacing:.08em;min-height:13px}' +
        '@keyframes ls-rot{to{transform:rotate(360deg)}}' +
        '.ls-fr{position:relative;border-radius:6.4%/4.57%;overflow:hidden;background:#010101}' +
        '.ls-img{position:absolute;inset:0;width:100%;height:100%;display:block;transition:opacity .25s;-webkit-user-drag:none}' +
        '.ls-btn{position:absolute;left:20%;top:89.43%;width:60%;height:6%;border:none;border-radius:999px;background:transparent;cursor:pointer;padding:0;transition:background .15s;-webkit-tap-highlight-color:transparent}' +
        '.ls-btn:hover{background:rgba(255,255,255,.14)}.ls-btn:focus{outline:none}' +
        '.ls-dots{position:absolute;left:0;right:0;top:96.6%;display:flex;justify-content:center;gap:.6em;pointer-events:none}' +
        '.ls-dots i{width:.45em;height:.45em;border-radius:50%;background:rgba(208,254,0,.3)}.ls-dots i.on{background:#D0FE00}' +
        '.ls-h{position:absolute;inset:0;padding:10% 11.8% 0;box-sizing:border-box;color:#D0FE00;font-family:"Helvetica Neue",Arial,sans-serif;line-height:1.45;text-align:left}' +
        '.ls-h h2{margin:0 0 2.4em;color:#FF7000;font-weight:700;font-size:1.36em;letter-spacing:.01em}' +
        '.ls-h h4{margin:1.5em 0 .8em;font-weight:700;font-size:1em}.ls-h h4:first-of-type{margin-top:0}' +
        '.ls-h ul{margin:0;padding:0 0 0 1.4em}.ls-h li{margin:0 0 .15em}.ls-h p{margin:0 0 .3em}' +
        '.ls-pill{position:absolute;left:20%;top:89.43%;width:60%;height:6%;border-radius:999px;background:#D0FE00;color:#010101;display:flex;align-items:center;justify-content:center;font:700 1.75em/1 "Helvetica Neue",Arial,sans-serif;letter-spacing:.02em;pointer-events:none}';
    // phones / tablets: frames fill the screen and are real text (reflowed, bigger) instead of the scaled SVG cards
    css += '.ls-fr.m{position:fixed;inset:0;border-radius:0;display:flex;flex-direction:column;box-sizing:border-box;width:auto;height:auto;font-size:15px;' +
        'padding:calc(env(safe-area-inset-top, 0px) + 30px) 24px calc(env(safe-area-inset-bottom, 0px) + 16px)}' +
        '.ls-c{flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;color:#D0FE00;font-family:"Schibsted Grotesk","Helvetica Neue",Arial,sans-serif;font-weight:400;line-height:1.42;transition:opacity .25s;scrollbar-width:none}.ls-c::-webkit-scrollbar{display:none}' +
        '.ls-c h2{margin:0 0 1em;color:#FF7000;font-family:"Sora","Helvetica Neue",Arial,sans-serif;font-size:1.55em;font-weight:700;line-height:1.15}.ls-c h2 span{color:#D0FE00;font-family:"Schibsted Grotesk","Helvetica Neue",Arial,sans-serif;font-weight:400;font-size:.78em;margin-left:.55em}' +
        '.ls-c .sub{font-family:"Sora","Helvetica Neue",Arial,sans-serif;font-weight:700;margin:0 0 1em}.ls-c p{margin:0 0 1em}.ls-c .or{color:#FF7000}.ls-c b{font-family:"Sora","Helvetica Neue",Arial,sans-serif;font-weight:700;margin-right:.35em}' +
        '.ls-c .draw{display:block;width:80%;max-height:17vh;margin:0 auto 1.1em;object-fit:contain}' +
        '.ls-c h4{margin:1.3em 0 .5em;font-family:"Sora","Helvetica Neue",Arial,sans-serif;font-size:1em;font-weight:700}.ls-c h4:first-of-type{margin-top:0}.ls-c ul{margin:0;padding:0 0 0 1.2em}.ls-c li{margin:0 0 .4em}' +
        '.ls-fr.m .ls-btn{position:static;flex:none;display:block;width:100%;max-width:360px;height:54px;margin:16px auto 0;background:#D0FE00;color:#010101;font:700 20px/1 "Sora","Helvetica Neue",Arial,sans-serif;letter-spacing:.02em;display:flex;align-items:center;justify-content:center;gap:.45em}' +
        '.ls-fr.m .ls-btn img{height:.82em;width:auto;display:block}' +
        '.ls-fr.m .ls-btn:hover{background:#D0FE00}.ls-fr.m .ls-dots{position:static;flex:none;margin-top:14px;font-size:16px}';
    var style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);
    var wrap = document.createElement('div'); wrap.id = 'ls-wrap';
    wrap.innerHTML = '<div id="ls-spin"><div id="ls-ring"></div><div id="ls-pct"></div></div>';
    document.body.appendChild(wrap);
    var spin = wrap.querySelector('#ls-spin'), pct = wrap.querySelector('#ls-pct');
    var fr = null, urls = [null, null, null], idx = -1, pressed = false, ready = false, spinFrom = 0, done = false;

    function touchHtml() {
        function ul(a) { return '<ul><li>' + a.join('</li><li>') + '</li></ul>'; }
        return '<div class="ls-h"><h2>MOVEMENT &amp; INTERACTION</h2>' +
            '<h4>LOOK AROUND</h4>' + ul(['Turn your phone to look around (if it asks for motion access, allow it).', 'Or slide a finger anywhere on the screen.']) +
            '<h4>MOVE</h4>' + ul(['Use the joystick at the bottom of the screen: push it up to walk forward, down to walk back, left or right to step sideways.', 'Double-tap the screen to crouch for the low pieces, and again to stand up.']) +
            '<h4>THE PIECES</h4><p>A line around a piece shows it can be opened.</p>' +
            ul(['Tap a piece to bring it closer.', 'Swipe up on the bar at the bottom to read its details.', 'Recto-verso works: tap again to turn them and see the back.', 'Books: the link in the text opens the book page.', 'Tap X or anywhere outside the piece to close. ? shows this help screen again.']) +
            '</div><div class="ls-pill">START</div>';
    }
    var drawUrl = null, arrowUrl = null;   // arrowUrl: the NEXT arrow cut from frame 1   // the blue figure from frame 1, cut out for the phone layout
    function mobileHtml(i) {
        function ul(a) { return '<ul><li>' + a.join('</li><li>') + '</li></ul>'; }
        var c;
        if (i === 0) c = '<h2>Michalis Pichler</h2><p class="sub">PATHOSFORMELN:<br>Belief in Progress</p>' +
            (drawUrl ? '<img class="draw" alt="" draggable="false" src="' + drawUrl + '">' : '') +
            '<p>This exhibition investigates the visual language of passion (\u201cSprache der Leidenschaft\u201d) associated with real existing socialism\u2019s utopia/dystopia, possibly juxtaposed with real existing capitalism\u2019s utopia/dystopia.</p>' +
            '<p>The series PATHOSFORMELN: Belief in Progress traces the Nachleben (afterlife) of certain postures that were to be found in socialist agitation/propaganda posters of the 1930s \u2013 1960s in the pages of a contemporary daily tabloid newspaper.</p>' +
            '<p>Gestures recur with striking formal similarity \u2014 the raised arm, the crowd, the figure of the herald \u2014 yet with wholly displaced meaning: the revolutionary worker becomes the sports celebrity, the collective becomes the fan.</p>';
        else if (i === 1) c = '<h2>VR Studio<span>PrivatePrint</span></h2>' +
            '<p class="or"><b>ARTIST:</b>Michalis Pichler</p>' +
            '<p class="or">Michalis Pichler is an artist and author who lives and works in Berlin. He co-founded Miss Read Art Book Festival in 2009, the Conceptual Poetics Day in 2013, and co-founded the Athens Art Book Fair in 2019. Pichler is a writer and artist on both sides of the imaginary boundary between visual art and literature. He invented recto-verso collage, using both pages as canvases and canvases as pages for artworks.</p>' +
            '<p style="margin-top:1.8em"><b>DESIGNER:</b>Borko Hadjievski</p>' +
            '<p>Borko is a multidisciplinary designer with 20 years of experience. They work on the intersection of architecture and art, exploring experimental spaces between the physical and the virtual. They developed the PrivatePrint VR Studio and have designed all of their virtual exhibitions.</p>';
        else c = '<h2>MOVEMENT &amp; INTERACTION</h2>' +
            '<h4>LOOK AROUND</h4>' + ul(['Turn your phone to look around (if it asks for motion access, allow it).', 'Or slide a finger anywhere on the screen.']) +
            '<h4>MOVE</h4>' + ul(['Use the joystick at the bottom of the screen: push it up to walk forward, down to walk back, left or right to step sideways.', 'Double-tap the screen to crouch for the low pieces, and again to stand up.']) +
            '<h4>THE PIECES</h4><p style="margin-bottom:.5em">A line around a piece shows it can be opened.</p>' +
            ul(['Tap a piece to bring it closer.', 'Swipe up on the bar at the bottom to read its details.', 'Recto-verso works: tap again to turn them and see the back.', 'Books: the link in the text opens the book page.', 'Tap X or anywhere outside the piece to close. ? shows this help screen again.']) +
            '<h4>VR (CARDBOARD)</h4>' + ul(['Tap VR at the top, then place the phone sideways in a Cardboard viewer.', 'Hold the viewer button to walk where you look. Tap while looking at a work to open it, tap it again to turn it over, tap while looking away to close it.']);
        return '<div class="ls-c">' + c + '</div>';
    }
    function size() {
        if (!fr || isTouch) return;
        var s = Math.max(0.3, Math.min((window.innerWidth - 24) / 500, (window.innerHeight - 24) / 700, 1.3));
        fr.style.width = Math.round(500 * s) + 'px'; fr.style.height = Math.round(700 * s) + 'px';
        fr.style.fontSize = (13 * s).toFixed(2) + 'px';
    }
    function render(fade) {
        var html = isTouch ? mobileHtml(idx) : (idx === 2 && !urls[2]) ? touchHtml() : '<img class="ls-img" alt="" draggable="false" src="' + urls[idx] + '">';
        var dots = '<div class="ls-dots">'; for (var k = 0; k < 3; k++) dots += '<i' + (k === idx ? ' class="on"' : '') + '></i>'; dots += '</div>';
        fr.innerHTML = html + '<button class="ls-btn" aria-label="' + (idx < 2 ? 'Next' : 'Start') + '">' + (isTouch ? (idx < 2 ? 'NEXT' + (arrowUrl ? '<img alt="" draggable="false" src="' + arrowUrl + '">' : ' \u2192') : 'START') : '') + '</button>' + dots;
        var im = fr.querySelector('.ls-img, .ls-c');
        if (im && fade) { im.style.opacity = '0'; setTimeout(function () { im.style.opacity = '1'; }, 30); }
    }
    function openIntro() {
        if (fr || pressed) return;
        fr = document.createElement('div'); fr.className = 'ls-fr' + (isTouch ? ' m' : '');
        spin.style.display = 'none';
        wrap.appendChild(fr);
        idx = urls[0] ? 0 : (urls[1] ? 1 : 2);
        size(); render(false);
        var last = 0;
        var act = function (e) {
            if (!(e.target.closest && e.target.closest('.ls-btn')) || pressed) return;
            if (e.type === 'click' && Date.now() - last < 600) return;   // the click that follows a handled press
            if (e.type === 'pointerup') last = Date.now();
            e.preventDefault(); next();
        };
        fr.addEventListener('pointerup', act); fr.addEventListener('click', act);
        window.addEventListener('resize', size);
        window.addEventListener('keydown', onKey);
    }
    function onKey(e) { if (e.key === 'Enter' && fr && !pressed) { e.preventDefault(); next(); } }
    function next() {
        if (idx < 2) {
            var n = idx + 1; while (n < 2 && !urls[n]) n++;
            var im = fr.querySelector('.ls-img, .ls-c'); if (im) im.style.opacity = '0';
            setTimeout(function () { idx = n; render(true); }, im ? 200 : 0);
            return;
        }
        start();
    }
    function start() {
        if (pressed) return;
        pressed = true;
        window.removeEventListener('keydown', onKey); window.removeEventListener('resize', size);
        if (fr) { fr.parentNode.removeChild(fr); fr = null; }
        spin.style.display = 'flex'; spinFrom = Date.now();
        app.introDone = true;
        try {   // this press counts as the user's gesture: unlock sound now (gallery-audio.js uses the same context)
            var AC = window.AudioContext || window.webkitAudioContext;
            var smc = null; try { smc = app.soundManager && app.soundManager.context; } catch (e2) {}
            if (AC || smc) { window.galleryAudioCtx = window.galleryAudioCtx || smc || new AC(); window.galleryAudioCtx.resume(); }
        } catch (err) {}
        if (!isTouch) {   // desktop: lock the mouse now, while this click still counts as the user's gesture
            var c = app.graphicsDevice && app.graphicsDevice.canvas;
            try { var p = c && c.requestPointerLock && c.requestPointerLock(); if (p && p.catch) p.catch(function () {}); } catch (err) {}
        }
        finish();
    }
    function finish() {
        if (done || !pressed || !ready) return;
        var wait = MIN_SPIN - (Date.now() - spinFrom);
        if (wait > 0) { setTimeout(finish, wait); return; }
        done = true;
        pct.textContent = '100%';
        wrap.style.opacity = '0';
        app.fire('intro:done');
        setTimeout(function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }, 700);
    }

    // fonts of the intro (self-hosted, OFL): Sora Bold for titles, Schibsted Grotesk for text
    function loadFonts() {
        if (!window.FontFace || !document.fonts) return;
        [['font_sora_700.bin', 'Sora', { weight: '700' }], ['font_schibsted_grotesk.bin', 'Schibsted Grotesk', { weight: '400 700' }]].forEach(function (f) {
            var a = app.assets.find(f[0], 'binary'); if (!a) return;
            var add = function () { try { var ff = new FontFace(f[1], a.resource, f[2]); document.fonts.add(ff); ff.load().catch(function () {}); } catch (e) {} };
            if (a.loaded) add(); else { a.ready(add); app.assets.load(a); }
        });
    }
    app.on('preload:start', function () {
        loadFonts();
        var pending = 0, found = 0;
        [1, 2, 3].forEach(function (n, i) {
            var a = app.assets.find('intro_frame_' + n + '.html', 'html');
            if (!a) return;
            found++; pending++;
            var use = function () {
                if (typeof a.resource === 'string' && a.resource.indexOf('<svg') >= 0) {
                    urls[i] = URL.createObjectURL(new Blob([a.resource], { type: 'image/svg+xml' }));
                    if (i === 0) {   // same file, viewBox narrowed to the drawing (title and text lie outside it)
                        var cut = a.resource.replace(/<svg([^>]*)>/, function (m0, at) { return '<svg' + at.replace(/\s(width|height|viewBox)="[^"]*"/g, '') + ' viewBox="106 165 288 154">'; });
                        drawUrl = URL.createObjectURL(new Blob([cut], { type: 'image/svg+xml' }));
                        var arr = a.resource.replace(/<svg([^>]*)>/, function (m0, at) { return '<svg' + at.replace(/\s(width|height|viewBox)="[^"]*"/g, '') + ' viewBox="292.5 638 28 17.5">'; });
                        arrowUrl = URL.createObjectURL(new Blob([arr], { type: 'image/svg+xml' }));
                    }
                }
                if (--pending === 0 || i === 0) { if (urls[0] || pending === 0) openIntro(); }
            };
            if (a.loaded) use(); else { a.ready(use); a.once('error', function () { if (--pending === 0) openIntro(); }); app.assets.load(a); }
        });
        if (!found) openIntro();                                   // no frame files: just the controls card
        setTimeout(function () { if (!fr && !pressed) openIntro(); }, 6000);   // slow connection: don't wait forever
    });
    app.on('preload:progress', function (v) { pct.textContent = Math.round(Math.min(1, Math.max(0, v)) * 100) + '%'; });
    // Warm-up: while the intro / ring still covers the screen, draw the whole gallery once in every direction
    // (no frustum culling, camera turned in 45 degree steps) so shaders and textures are ready before the visitor
    // looks around. Without this the first fast turn freezes for ~1 s while the GPU catches up.
    function prewarm(cb) {
        var cams = app.root.findComponents('camera'), saved = cams.map(function (c) { return c.frustumCulling; });
        var main = null; cams.forEach(function (c) { if (!main || c.entity.name === 'View') main = c; });
        cams.forEach(function (c) { c.frustumCulling = false; });
        var steps = [], n = 0, ended = false;
        [0, -35, 35].forEach(function (p) { for (var y = 0; y < 360; y += 45) steps.push([p, y]); });
        var rot = main && main.entity.getLocalRotation().clone();
        var post = function () { var st = steps[Math.min(n, steps.length - 1)]; if (main) main.entity.setLocalEulerAngles(st[0], st[1], 0); };
        var end = function () {
            if (ended) return; ended = true;
            app.off('postupdate', post); app.off('frameend', fe);
            cams.forEach(function (c, i) { c.frustumCulling = saved[i]; });
            if (main && rot) main.entity.setLocalRotation(rot);
            cb();
        };
        var fe = function () { if (++n >= steps.length + 2) end(); };
        app.on('postupdate', post); app.on('frameend', fe);
        // never hold the visitor back for long; the clock only runs while the tab is visible (hidden tabs draw no frames)
        var arm = function () { if (document.visibilityState !== 'hidden') { document.removeEventListener('visibilitychange', arm); setTimeout(end, 15000); } };
        if (document.visibilityState === 'hidden') document.addEventListener('visibilitychange', arm); else arm();
    }
    app.on('start', function () { prewarm(function () { ready = true; finish(); }); });
});
