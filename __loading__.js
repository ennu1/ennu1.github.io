// loading-screen.js – intro frames first (NEXT, NEXT, START) while the exhibition loads in the background,
// then the PrivatePrint logo filling up with lime, with the percentage, until it is ready (shown at least a moment, to settle in).
pc.script.createLoadingScreen(function (app) {
    var LOGO = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 707.118 148.288"><path d="M0.6 69.691 C0.6 60.391 0.3 52.892 0 45.992 L11.85 45.992 L12.449 58.441 L12.75 58.441 C18.149 49.592 26.699 44.342 38.548 44.342 C56.098 44.342 69.297 59.191 69.297 81.24 C69.297 107.339 53.398 120.239 36.298 120.239 C26.699 120.239 18.299 116.039 13.949 108.839 L13.649 108.839 L13.649 148.288 L0.6 148.288 Z M13.649 89.04 C13.649 90.99 13.949 92.79 14.25 94.44 C16.649 103.589 24.599 109.889 34.049 109.889 C47.998 109.889 56.098 98.49 56.098 81.84 C56.098 67.291 48.448 54.841 34.499 54.841 C25.499 54.841 17.099 61.291 14.549 71.191 C14.1 72.841 13.649 74.791 13.649 76.59 Z"/><path d="M89.994 61.624 L88.942 45.997 L77.81 45.997 L77.143 121.91 L90.034 121.91 L89.945 87.246 C89.945 58.425 107.606 58.122 123.185 58.122 C125.735 58.122 129.905 58.378 133.81 58.75 C133.81 54.424 133.81 50.734 133.81 46.244 C133.81 46.234 133.81 46.225 133.81 46.215 C133.81 46.161 133.81 46.106 133.81 46.052 L131.685 45.997 C107.733 45.997 95.252 49.746 89.994 61.624 Z"/><path d="M155.599 24.742 C155.755 29.444 152.307 33.205 146.822 33.205 C141.963 33.205 138.516 29.444 138.516 24.742 C138.516 19.883 142.12 16.122 147.135 16.122 C152.307 16.122 155.599 19.883 155.599 24.742 Z M140.966 121.91 L140.966 46.056 L154.031 46.056 L154.031 121.91 Z"/><path d="M282.063 121.297 L280.982 111.884 L280.519 111.884 C276.353 117.748 268.329 122.995 257.681 122.995 C242.559 122.995 234.843 112.347 234.843 101.545 C234.843 83.491 250.891 73.615 279.748 73.769 L279.748 72.226 C279.748 66.054 278.05 54.943 262.774 54.943 C255.829 54.943 248.577 57.103 243.33 60.498 L240.244 51.548 C246.416 47.536 255.366 44.913 264.779 44.913 C287.618 44.913 293.173 60.498 293.173 75.467 L293.173 103.397 C293.173 109.878 293.482 116.205 294.407 121.297 Z M280.056 83.182 C265.242 82.873 248.422 85.497 248.422 100.002 C248.422 108.798 254.286 112.964 261.23 112.964 C270.952 112.964 277.125 106.792 279.285 100.465 C279.748 99.077 280.056 97.533 280.056 96.144 Z"/><path d="M325.515 25.001 L325.515 46.501 L345.005 46.501 L345.005 56.865 L325.515 56.865 L325.515 97.234 C325.515 106.515 326.127 111.633 333.707 111.633 C337.264 111.633 341.911 111.31 343.613 110.846 L344.231 121.055 C341.602 122.137 337.425 122.91 332.167 122.91 C325.825 122.91 321.634 120.681 318.386 116.969 C314.519 112.947 313.121 106.643 313.121 97.827 L313.121 57.071 L300.613 56.865 L300.613 46.501 L313.121 46.803 L313.121 28.479 Z"/><path d="M175.369 45.97 L190.292 88.695 C192.805 95.607 194.847 101.89 196.418 108.174 L196.889 108.174 C198.617 101.89 200.816 95.607 203.329 88.695 L218.095 45.97 L232.546 45.97 L202.701 121.997 L189.506 121.997 L160.604 45.97 Z"/><path d="M388.736 123.687 C383.241 123.687 378.222 122.801 373.678 121.032 C369.135 119.263 365.238 116.673 361.99 113.265 C358.74 109.858 356.216 105.698 354.421 100.784 C352.624 95.871 351.726 90.271 351.726 83.983 C351.726 77.802 352.599 72.268 354.342 67.381 C356.085 62.494 358.515 58.334 361.633 54.899 C364.75 51.465 368.501 48.837 372.886 47.014 C377.271 45.191 382.079 44.28 387.309 44.28 C392.75 44.28 397.663 45.179 402.049 46.974 C406.434 48.771 410.172 51.373 413.263 54.781 C416.354 58.188 418.731 62.349 420.395 67.262 C422.059 72.175 422.891 77.75 422.891 83.983 L422.891 87.232 L365.833 87.232 C366.15 91.618 366.929 95.422 368.171 98.644 C369.412 101.867 371.05 104.548 373.084 106.688 C375.117 108.828 377.456 110.426 380.098 111.482 C382.738 112.54 385.618 113.068 388.736 113.068 C390.954 113.068 393.173 112.764 395.393 112.156 C397.612 111.549 399.605 110.664 401.376 109.501 C403.145 108.339 404.585 106.9 405.694 105.182 C406.804 103.466 407.385 101.497 407.438 99.278 L421.545 99.278 C420.962 103.189 419.734 106.662 417.859 109.699 C415.984 112.738 413.606 115.286 410.727 117.347 C407.847 119.407 404.533 120.979 400.782 122.062 C397.03 123.144 393.015 123.687 388.736 123.687 Z M408.627 76.613 C407.57 69.429 405.126 64.013 401.296 60.367 C397.465 56.722 392.803 54.899 387.309 54.899 C384.615 54.899 382.079 55.349 379.701 56.247 C377.324 57.145 375.21 58.493 373.362 60.288 C371.512 62.085 369.954 64.344 368.686 67.064 C367.418 69.786 366.519 72.968 365.991 76.613 Z"/><path d="M430.267 69.629 C430.267 60.329 429.966 52.83 429.667 45.93 L441.516 45.93 L442.116 58.38 L442.416 58.38 C447.816 49.53 456.365 44.28 468.215 44.28 C485.764 44.28 498.964 59.13 498.964 81.178 C498.964 107.277 483.065 120.177 465.965 120.177 C456.365 120.177 447.966 115.977 443.616 108.777 L443.316 108.777 L443.316 148.226 L430.267 148.226 Z M443.316 88.978 C443.316 90.928 443.616 92.728 443.916 94.378 C446.316 103.527 454.266 109.827 463.715 109.827 C477.665 109.827 485.764 98.428 485.764 81.778 C485.764 67.229 478.115 54.779 464.165 54.779 C455.166 54.779 446.766 61.229 444.216 71.129 C443.766 72.779 443.316 74.729 443.316 76.528 Z"/><path d="M583.432 24.562 C583.589 29.264 580.14 33.026 574.655 33.026 C569.797 33.026 566.349 29.264 566.349 24.562 C566.349 19.704 569.953 15.943 574.969 15.943 C580.14 15.943 583.432 19.704 583.432 24.562 Z M568.799 121.731 L568.799 45.877 L581.865 45.877 L581.865 121.731 Z"/><path d="M591.519 66.49 C591.519 58.67 591.362 52.258 590.893 46.001 L603.093 46.001 L603.875 58.514 L604.188 58.514 C607.942 51.319 616.701 44.28 629.214 44.28 C639.693 44.28 655.96 50.537 655.96 76.501 L655.96 121.704 L642.196 121.704 L642.196 78.065 C642.196 65.865 637.66 55.699 624.678 55.699 C615.606 55.699 608.567 62.111 606.221 69.775 C605.596 71.496 605.283 73.842 605.283 76.188 L605.283 121.704 L591.519 121.704 Z"/><path d="M518.661 61.654 L517.608 46.027 L506.476 46.027 L505.81 121.94 L518.701 121.94 L518.612 87.276 C518.612 58.455 536.273 58.152 551.851 58.152 C554.402 58.152 558.572 58.408 562.476 58.779 C562.476 54.454 562.476 50.764 562.476 46.274 C562.476 46.264 562.476 46.254 562.476 46.244 C562.476 46.19 562.476 46.136 562.476 46.082 L560.351 46.027 C536.399 46.027 523.919 49.776 518.661 61.654 Z"/><path d="M687.629 25.001 L687.629 46.501 L707.118 46.501 L707.118 56.865 L687.629 56.865 L687.629 97.234 C687.629 106.515 688.241 111.633 695.82 111.633 C699.378 111.633 704.024 111.31 705.726 110.846 L706.345 121.055 C703.715 122.137 699.539 122.91 694.28 122.91 C687.939 122.91 683.747 120.681 680.499 116.969 C676.632 112.947 675.234 106.643 675.234 97.827 L675.234 57.071 L662.726 56.865 L662.726 46.501 L675.234 46.803 L675.234 28.479 Z"/><polygon points="31.84,32.969 23.445,37.295 6.649,4.701 15.044,0.376"/><polygon points="461.321,32.594 452.927,36.919 436.131,4.326 444.525,0"/></svg>';
    var MIN_SPIN = 1500;
    var mm = function (q) { return !!(window.matchMedia && window.matchMedia(q).matches); };
    var isTouch = mm('(pointer: coarse)') || (!mm('(pointer: fine)') && navigator.maxTouchPoints > 0);
    var css = '' +
        '#ls-wrap{position:fixed;inset:0;background:#010101;z-index:1000;display:flex;align-items:center;justify-content:center;transition:opacity .6s;-webkit-user-select:none;user-select:none}' +
        '#ls-spin{display:flex;flex-direction:column;align-items:center;transition:opacity .3s}' +
        '#ls-logo{position:relative;width:min(300px,68vw);aspect-ratio:707.118/148.288}' +
        '#ls-logo>svg{position:absolute;left:0;top:0;width:100%;height:100%;display:block;fill:#fff;fill-opacity:.24}' +
        '#ls-water{position:absolute;left:0;top:0;width:100%;height:100%;overflow:hidden;-webkit-mask-size:100% 100%;mask-size:100% 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}' +
        '#ls-level{position:absolute;left:0;top:0;width:100%;height:100%;transform:translateY(110%);transition:transform .7s cubic-bezier(.3,.7,.4,1);will-change:transform}' +
        '#ls-wave,#ls-wave2{position:absolute;left:0;top:-9px;width:calc(100% + 64px);height:calc(100% + 9px);will-change:transform}' +
        '#ls-wave{animation:ls-wave 1.1s linear infinite}' +
        '#ls-wave2{top:-12px;height:calc(100% + 12px);opacity:.45;animation:ls-wave2 1.8s linear infinite}' +
        '@keyframes ls-wave{to{transform:translateX(-64px)}}' +
        '@keyframes ls-wave2{from{transform:translateX(-64px)}to{transform:translateX(0)}}' +
        '#ls-pct{margin-top:18px;color:#D0FE00;font:600 12px/1 sans-serif;letter-spacing:.08em;min-height:12px;opacity:.75}' +
        '.ls-fr{position:relative;border-radius:6.4%/4.57%;overflow:hidden;background:#010101}' +
        '.ls-img{position:absolute;inset:0;width:100%;height:100%;display:block;transition:opacity .25s,transform .25s;-webkit-user-drag:none}' +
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
        '.ls-c{flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;color:#D0FE00;font-family:"Schibsted Grotesk","Helvetica Neue",Arial,sans-serif;font-weight:400;line-height:1.42;transition:opacity .25s,transform .25s;scrollbar-width:none}.ls-c::-webkit-scrollbar{display:none}' +
        '.ls-c h2{margin:0 0 1em;color:#FF7000;font-family:"Sora","Helvetica Neue",Arial,sans-serif;font-size:1.55em;font-weight:700;line-height:1.15}.ls-c h2 span{color:#D0FE00;font-family:"Schibsted Grotesk","Helvetica Neue",Arial,sans-serif;font-weight:400;font-size:.78em;margin-left:.55em}' +
        '.ls-c .sub{font-family:"Sora","Helvetica Neue",Arial,sans-serif;font-weight:700;margin:0 0 1em}.ls-c p{margin:0 0 1em}.ls-c .or{color:#FF7000}.ls-c b{font-family:"Sora","Helvetica Neue",Arial,sans-serif;font-weight:700;margin-right:.35em}' +
        '.ls-c .draw{display:block;width:80%;max-height:17vh;margin:0 auto 1.1em;object-fit:contain}' +
        '.ls-c h4{margin:1.3em 0 .5em;font-family:"Sora","Helvetica Neue",Arial,sans-serif;font-size:1em;font-weight:700}.ls-c h4:first-of-type{margin-top:0}.ls-c ul{margin:0;padding:0 0 0 1.2em}.ls-c li{margin:0 0 .4em}' +
        '.ls-fr.m .ls-btn{position:static;flex:none;display:block;width:100%;max-width:360px;height:54px;margin:16px auto 0;background:#D0FE00;color:#010101;font:700 20px/1 "Sora","Helvetica Neue",Arial,sans-serif;letter-spacing:.02em;display:flex;align-items:center;justify-content:center;gap:.45em}' +
        '.ls-fr.m .ls-btn img{height:.82em;width:auto;display:block}' +
        '.ls-fr.m .ls-btn:hover{background:#D0FE00}.ls-fr.m .ls-dots{position:static;flex:none;margin-top:14px;font-size:16px}';
    css += '.ls-back{position:absolute;left:6%;top:89.43%;width:8.4%;height:6%;border:none;border-radius:50%;background:#D0FE00;cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center;-webkit-tap-highlight-color:transparent;transition:filter .15s}' +
        '.ls-back:hover{filter:brightness(1.12)}.ls-back:focus{outline:none}.ls-back img{height:44%;width:auto;transform:scaleX(-1);display:block}';
    var style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);
    var wrap = document.createElement('div'); wrap.id = 'ls-wrap';
    wrap.innerHTML = '<div id="ls-spin"><div id="ls-logo">' + LOGO + '<div id="ls-water"><div id="ls-level"><div id="ls-wave2"></div><div id="ls-wave"></div></div></div></div><div id="ls-pct"></div></div>';
    document.body.appendChild(wrap);
    var spin = wrap.querySelector('#ls-spin'), pct = wrap.querySelector('#ls-pct');
    // loading logo: the PrivatePrint letters fill up with lime "water" (waves move by CSS transforms, so they keep
    // going even while the page is busy; the level follows the loading / warm-up progress)
    var level = wrap.querySelector('#ls-level'), water = wrap.querySelector('#ls-water');
    var maskUrl = 'url("data:image/svg+xml,' + encodeURIComponent(LOGO) + '")';
    water.style.webkitMaskImage = maskUrl; water.style.maskImage = maskUrl;
    var waveSvg = function (y) { return 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 10"><path d="M0 ' + y + 'Q16 0 32 ' + y + 'T64 ' + y + 'V10H0Z" fill="#D0FE00"/></svg>') + '")'; };
    var lime = 'linear-gradient(#D0FE00,#D0FE00)';
    wrap.querySelector('#ls-wave').style.background = waveSvg(5) + ' 0 0/64px 10px repeat-x,' + lime + ' 0 9px/100% 100% no-repeat';
    wrap.querySelector('#ls-wave2').style.background = waveSvg(6) + ' 0 0/64px 10px repeat-x,' + lime + ' 0 9px/100% 100% no-repeat';
    // phase 0 = first loader (waits for the intro frames), phase 1 = after START (exhibition download + warm-up)
    var loadP = 0, warmP = 0, baseP = null, phase = 0, introP = 0, floorP = 0;
    function showLevel() {
        var d;
        if (phase === 0) d = 0.2 + 0.8 * introP;   // rises to 20 % while the engine starts, then follows the intro frames
        else {
            var t = 0.5 * loadP + 0.5 * warmP;
            if (baseP === null) baseP = t;
            d = baseP >= 1 ? 1 : Math.max(0, Math.min(1, (t - baseP) / (1 - baseP)));
            d = floorP + (1 - floorP) * d;   // the first 20 % fill while the heavy first frames get ready
        }
        var f = 0.06 + 0.94 * d;   // a little water from the start
        level.style.transform = 'translateY(calc(' + ((1 - f) * 100).toFixed(2) + '% + ' + ((1 - f) * 12).toFixed(1) + 'px))';
        pct.textContent = Math.round(d * 100) + '%';
    }
    requestAnimationFrame(function () { requestAnimationFrame(showLevel); });   // from empty, animated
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
    var busyGo = false, waitNext = false, framesLeft = 0;
    function render(fade, dir) {
        var html = isTouch ? mobileHtml(idx) : (idx === 2 && !urls[2]) ? touchHtml() : '<img class="ls-img" alt="" draggable="false" src="' + urls[idx] + '">';
        var dots = '<div class="ls-dots">'; for (var k = 0; k < 3; k++) dots += '<i' + (k === idx ? ' class="on"' : '') + '></i>'; dots += '</div>';
        // desktop: small back button left of the pill, with the NEXT arrow mirrored
        var back = (!isTouch && idx > firstIdx()) ? '<button class="ls-back" aria-label="Back">' + (arrowUrl ? '<img alt="" draggable="false" src="' + arrowUrl + '">' : '\u2190') + '</button>' : '';
        fr.innerHTML = html + '<button class="ls-btn" aria-label="' + (idx < 2 ? 'Next' : 'Start') + '">' + (isTouch ? (idx < 2 ? 'NEXT' + (arrowUrl ? '<img alt="" draggable="false" src="' + arrowUrl + '">' : ' \u2192') : 'START') : '') + '</button>' + back + dots;
        var im = fr.querySelector('.ls-img, .ls-c');
        if (im && fade) { im.style.opacity = '0'; im.style.transform = 'translateX(' + ((dir || 1) * 28) + 'px)'; setTimeout(function () { im.style.opacity = '1'; im.style.transform = ''; }, 30); }
    }
    function firstIdx() { return urls[0] ? 0 : (urls[1] ? 1 : 2); }
    function go(n, dir) {
        if (n === idx || busyGo || pressed) return;
        busyGo = true;
        var im = fr.querySelector('.ls-img, .ls-c');
        if (im) { im.style.opacity = '0'; im.style.transform = 'translateX(' + (-dir * 28) + 'px)'; }
        setTimeout(function () { idx = n; render(true, dir); busyGo = false; }, im ? 200 : 0);
    }
    // the first loader fills up, stays full for a second, fades, then the first frame fades in
    var introQueued = false;
    function openIntro() {
        if (fr || pressed || introQueued) return;
        introQueued = true;
        introP = 1; showLevel();
        setTimeout(function () {
            spin.style.transition = 'opacity .4s'; spin.style.opacity = '0';
            setTimeout(openIntroNow, 400);
        }, 700 + 1000);
    }
    function openIntroNow() {
        if (fr || pressed) return;
        fr = document.createElement('div'); fr.className = 'ls-fr' + (isTouch ? ' m' : '');
        spin.style.display = 'none'; spin.style.opacity = '1';
        fr.style.opacity = '0'; fr.style.transition = 'opacity .5s';
        wrap.appendChild(fr);
        idx = firstIdx();
        size(); render(false);
        requestAnimationFrame(function () { requestAnimationFrame(function () { if (fr) fr.style.opacity = '1'; }); });
        var last = 0;
        var act = function (e) {
            var bk = e.target.closest && e.target.closest('.ls-back');
            if (!(e.target.closest && e.target.closest('.ls-btn')) && !bk || pressed) return;
            if (e.type === 'click' && Date.now() - last < 600) return;   // the click that follows a handled press
            if (e.type === 'pointerup') last = Date.now();
            e.preventDefault(); if (bk) prev(); else next();
        };
        fr.addEventListener('pointerup', act); fr.addEventListener('click', act);
        // swipe left / right between the frames (phones, touch screens)
        var sx = 0, sy = 0, st = 0;
        fr.addEventListener('touchstart', function (e) { var t = e.changedTouches[0]; sx = t.clientX; sy = t.clientY; st = Date.now(); }, { passive: true });
        fr.addEventListener('touchend', function (e) {
            var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
            if (pressed || Date.now() - st > 900 || Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
            if (dx < 0) { if (idx < 2) next(); } else prev();
        }, { passive: true });
        window.addEventListener('resize', size);
        window.addEventListener('keydown', onKey);
    }
    function onKey(e) {
        if (!fr || pressed) return;
        if (e.key === 'Enter') { e.preventDefault(); next(); }
        else if (e.key === 'ArrowRight' && idx < 2) { e.preventDefault(); next(); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
    }
    function next() {
        if (idx < 2) { if (!urls[idx + 1] && framesLeft > 0) { waitNext = true; return; }   // next frame still downloading: go as soon as it arrives
            var n = idx + 1; while (n < 2 && !urls[n]) n++; go(n, 1); return; }
        start();
    }
    function prev() { var n = idx - 1; while (n > 0 && !urls[n]) n--; if (n >= firstIdx()) go(n, -1); }
    // shared with controls-hint.js (the help screen shows the same frames on phones)
    window.pathosIntro = { html: function (i) { return mobileHtml(i); }, arrow: function () { return arrowUrl; } };
    function start() {
        if (pressed) return;
        pressed = true;
        warm();
        window.removeEventListener('keydown', onKey); window.removeEventListener('resize', size);
        if (fr) { fr.parentNode.removeChild(fr); fr = null; }
        spin.style.display = 'flex'; spinFrom = Date.now();
        phase = 1; floorP = 0; baseP = null; level.style.transition = 'none'; showLevel(); void level.offsetWidth; level.style.transition = '';   // start empty after START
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
        done = true;
        loadP = warmP = 1; showLevel();
        // the full logo stays for a second (after the water reaches the top), then the logo fades out,
        // then the black fades into the exhibition
        var hold = Math.max(700 + 1000, MIN_SPIN - (Date.now() - spinFrom));
        setTimeout(function () {
            spin.style.transition = 'opacity .5s'; spin.style.opacity = '0';
            setTimeout(function () {
                wrap.style.pointerEvents = 'none';
                wrap.style.transition = 'opacity 1.2s ease'; wrap.style.opacity = '0';
                app.fire('intro:done');
                setTimeout(function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }, 1300);
            }, 550);
        }, hold);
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
            found++; pending++; framesLeft++;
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
                framesLeft--; introP = Math.max(introP, Math.min(1, 1 - framesLeft / 3)); showLevel();
                if (--pending === 0 || i === 0) { if (urls[0] || pending === 0) openIntro(); }
                if (waitNext && fr) { waitNext = false; next(); }   // NEXT was pressed before this frame had arrived
            };
            if (a.loaded) use(); else { a.ready(use); a.once('error', function () { framesLeft--; if (--pending === 0) openIntro(); if (waitNext && fr) { waitNext = false; next(); } }); app.assets.load(a); }
        });
        if (!found) openIntro();                                   // no frame files: just the controls card
        setTimeout(function () { if (!fr && !pressed) openIntro(); }, 6000);   // slow connection: don't wait forever
    });
    app.on('preload:progress', function (v) { loadP = Math.min(1, Math.max(0, v)); showLevel(); });
    // Warm-up: while the intro / ring still covers the screen, draw the whole gallery once in every direction
    // (no frustum culling, camera turned in 45 degree steps) so shaders and textures are ready before the visitor
    // looks around. Without this the first fast turn freezes for ~1 s while the GPU catches up.
    function prewarm(cb) {
        var cams = app.root.findComponents('camera'), saved = cams.map(function (c) { return c.frustumCulling; });
        var main = null; cams.forEach(function (c) { if (!main || c.entity.name === 'View') main = c; });
        cams.forEach(function (c) { c.frustumCulling = false; });
        // Step 1: draw the gallery a few materials at a time, so shader compiles and texture uploads are spread over
        // many short frames instead of one long freeze. Step 2: turn the camera through 24 directions with everything.
        var mis = [], byMat = [], matIdx = new Map();
        app.root.findComponents('render').concat(app.root.findComponents('model')).forEach(function (r) {
            if (!r.enabled || !r.entity.enabled || r.entity._enabledInHierarchy === false || !r.meshInstances) return;
            r.meshInstances.forEach(function (mi) {
                if (!mi.visible) return;
                mis.push(mi);
                var k = matIdx.get(mi.material); if (k === undefined) { k = byMat.length; matIdx.set(mi.material, k); byMat.push([]); }
                byMat[k].push(mi);
            });
        });
        var groups = [], G = Math.min(byMat.length, 16), per = Math.max(1, Math.ceil(byMat.length / Math.max(G, 1)));
        for (var g = 0; g < G; g++) { var list = []; byMat.slice(g * per, (g + 1) * per).forEach(function (x) { list = list.concat(x); }); if (list.length) groups.push(list); }
        var dirs = []; [0, -35, 35].forEach(function (p) { for (var y = 0; y < 360; y += 45) dirs.push([p, y]); });
        var total = groups.length + dirs.length + 2, n = 0, ended = false, shown = -1;
        var rot = main && main.entity.getLocalRotation().clone();
        var showAll = function () { mis.forEach(function (mi) { mi.visible = true; }); };
        var post = function () {
            if (n < groups.length) {
                if (shown !== n) { shown = n; mis.forEach(function (mi) { mi.visible = false; }); groups[n].forEach(function (mi) { mi.visible = true; }); }
                return;
            }
            if (shown !== -2) { shown = -2; showAll(); }
            var st = dirs[Math.min(n - groups.length, dirs.length - 1)]; if (main) main.entity.setLocalEulerAngles(st[0], st[1], 0);
        };
        var end = function () {
            if (ended) return; ended = true;
            app.off('postupdate', post); app.off('frameend', fe);
            showAll();
            cams.forEach(function (c, i) { c.frustumCulling = saved[i]; });
            if (main && rot) main.entity.setLocalRotation(rot);
            warmP = 1; showLevel();
            cb();
        };
        var fe = function () { n++; warmP = Math.min(1, n / total); showLevel(); if (n >= total) end(); };
        app.on('postupdate', post); app.on('frameend', fe);
        // never hold the visitor back for long; the clock only runs while the tab is visible (hidden tabs draw no frames)
        var arm = function () { if (document.visibilityState !== 'hidden') { document.removeEventListener('visibilitychange', arm); setTimeout(end, 15000); } };
        if (document.visibilityState === 'hidden') document.addEventListener('visibilitychange', arm); else arm();
    }
    // The warm-up can block the page for a few seconds on slower PCs, so it no longer runs while the visitor reads
    // the intro (the buttons would not react). Until START the gallery is not drawn at all (the intro covers it);
    // the warm-up runs behind the loading ring after START.
    var started = false, warming = false;
    function warm() {
        if (warming || !started || !pressed) return;
        warming = true;
        // let the browser draw the logo loader first (two frames + a moment), only then start the heavy work,
        // otherwise the last intro frame stays frozen on screen
        // the water rises to about 20 % first (a CSS transition, so it keeps moving even if the page is busy),
        // then the warm-up fills the rest
        requestAnimationFrame(function () { requestAnimationFrame(function () {
            floorP = 0.2; level.style.transition = 'transform .8s cubic-bezier(.3,.7,.4,1)'; showLevel();
            setTimeout(function () {
                level.style.transition = '';
                app.autoRender = true;
                prewarm(function () { ready = true; finish(); });
            }, 800);
        }); });
    }
    app.on('start', function () { started = true; app.autoRender = false; warm(); });
});
