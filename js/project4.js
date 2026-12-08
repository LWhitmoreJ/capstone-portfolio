document.addEventListener('DOMContentLoaded', () => {

    (() => {
        const STEP_MS = 3000;               // how often the images swap inside a slide
        const STEPS = 3;                  // images per slot  ->  slide time = 3 x 3s = 9s
        const FADE_MS = 800;                // matches the .8s slide fade in the CSS

        const slides = [...document.querySelectorAll('.slide')];
        const main = document.querySelector('main');
        const dots = [...document.querySelectorAll('.dot')];
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

        let current = 0, step = 0, timer = null;
        let hovering = false, focused = false, started = false;

        /* Show image number `n` in every slot of a slide */
        function showStep(slide, n) {
            slide.querySelectorAll('.slot').forEach(slot => {
                [...slot.querySelectorAll('.shot')].forEach((item, i) => {
                    const on = i === n;
                    item.classList.toggle('on', on);
                    if (item.tagName === 'VIDEO') {
                        if (on) { item.currentTime = 0; if (!reduceMotion.matches) item.play().catch(() => { }); }
                        else item.pause();
                    }
                });
            });
        }

        /* Switch to a different slide (field) */
        function show(index) {
            const next = (index + slides.length) % slides.length;
            if (started && next === current) return;
            started = true;

            slides.forEach((slide, i) => {
                if (i === next) {
                    showStep(slide, 0);               // start the new field on its first images
                    slide.classList.add('active');    // CSS handles fade out, then in
                } else if (slide.classList.contains('active')) {
                    slide.classList.remove('active');
                    // let the last images stay put while the slide fades out, then stop videos
                    setTimeout(() => slide.querySelectorAll('video').forEach(v => v.pause()), FADE_MS);
                }
            });

            current = next;
            step = 0;
            updateDots();
        }

        /* One tick every 3s: next images, or next slide after the third set */
        function tick() {
            step++;
            if (step >= STEPS) show(current + 1);
            else showStep(slides[current], step);
            startTimer();
        }
        function startTimer() {
            clearTimeout(timer);
            if (reduceMotion.matches || hovering || focused) return;
            timer = setTimeout(tick, STEP_MS);
        }

        function updateDots() {
            dots.forEach(dot => {
                const on = Number(dot.dataset.slide) === current;
                dot.classList.toggle('on', on);
                dot.textContent = on ? '\u2605' : '\u2606';
                if (on) dot.setAttribute('aria-current', 'true'); else dot.removeAttribute('aria-current');
            });
        }

        /* Arrows and dots */
        document.querySelectorAll('.arrow').forEach(btn => {
            btn.addEventListener('click', () => {
                show(current + (btn.classList.contains('next') ? 1 : -1));
                startTimer();
            });
        });
        dots.forEach(dot => dot.addEventListener('click', () => { show(Number(dot.dataset.slide)); startTimer(); }));

        /* Pause while reading, using the controls, or navigating by keyboard */
        function updatePause() { main.classList.toggle('paused', hovering || focused); startTimer(); }
        document.querySelectorAll('.slide-text, .indicator').forEach(el => {
            el.addEventListener('mouseenter', () => { hovering = true; updatePause(); });
            el.addEventListener('mouseleave', () => { hovering = false; updatePause(); });
        });
        main.addEventListener('focusin', () => { focused = true; updatePause(); });
        main.addEventListener('focusout', e => { if (!main.contains(e.relatedTarget)) { focused = false; updatePause(); } });
        reduceMotion.addEventListener('change', startTimer);

        /* ---------- Step 7: nav buttons control the slideshow ---------- */
        // Links like href="#web" jump to that slide instead of scrolling
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            const i = slides.findIndex(sl => '#' + sl.id === link.getAttribute('href'));
            if (i < 0) return;
            link.addEventListener('click', e => {
                e.preventDefault();
                show(i);
                startTimer();
            });
        });

        // The logo takes you back to the first slide when you're already on this page
        document.querySelector('.logo').addEventListener('click', e => {
            e.preventDefault();
            show(0);
            startTimer();
            history.replaceState(null, '', location.pathname);
        });

        // Arriving from another page (e.g. index.html#uiux) starts on that slide
        const startIndex = slides.findIndex(sl => '#' + sl.id === location.hash);
        show(startIndex >= 0 ? startIndex : 0);
        startTimer();

        // Clicking a thumbnail shows that image in the large stage
        const stage = document.getElementById('stage-img');
        document.querySelectorAll('.thumb').forEach(btn => {
            btn.addEventListener('click', () => {
                stage.src = btn.dataset.src;
                stage.alt = btn.dataset.alt;
                document.querySelectorAll('.thumb').forEach(t => t.classList.toggle('on', t === btn));
            });
        });

    })();

});