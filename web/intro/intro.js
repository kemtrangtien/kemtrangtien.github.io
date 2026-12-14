/* ==========================================================================
   KEM TRANG TIEN - 3-LAYER 2D PAPER TEAR INTRO CONTROLLER
   ========================================================================== */
(function () {
    var KTT_INTRO_CONFIG = {
        creamLayer: 'intro/assets/layer-cream.png',
        leftLayer: 'intro/assets/layer-left.png',
        rightLayer: 'intro/assets/layer-right.png',
        autoPlayDelayMs: 1200, // Dừng 1.2s để nhìn rõ bìa giấy trước khi xé
        hintText: 'Kem Tràng Tiền • "Ăn không cần ghế, vì ngon khỏi phải bàn"',
        skipText: 'Bỏ qua Intro →',
        replayText: '↻ Xem lại Intro'
    };

    var overlay, replayBtn, canvas, ctx;
    var isTorn = false;
    var autoTimer = null;
    var particles = [];
    var animFrame = null;

    function buildIntroDOM() {
        overlay = document.createElement('div');
        overlay.id = 'ktt-intro-overlay';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-label', 'Intro Chiến dịch Kem Tràng Tiền');

        overlay.innerHTML =
            '<div class="ktt-intro-stage">' +
                '<div class="ktt-layer ktt-layer-cream">' +
                    '<img src="' + KTT_INTRO_CONFIG.creamLayer + '" alt="Nền giấy kem Kem Tràng Tiền">' +
                '</div>' +
                '<div class="ktt-layer ktt-layer-left">' +
                    '<img src="' + KTT_INTRO_CONFIG.leftLayer + '" alt="Mảng giấy xanh bên trái">' +
                '</div>' +
                '<div class="ktt-layer ktt-layer-right">' +
                    '<img src="' + KTT_INTRO_CONFIG.rightLayer + '" alt="Mảng giấy xanh bên phải">' +
                '</div>' +
            '</div>' +
            '<canvas id="ktt-tear-particles"></canvas>' +
            '<button type="button" class="ktt-intro-skip">' + KTT_INTRO_CONFIG.skipText + '</button>' +
            '<div class="ktt-intro-hint"><span>✂️</span><span>' + KTT_INTRO_CONFIG.hintText + '</span></div>';

        document.body.appendChild(overlay);

        replayBtn = document.createElement('button');
        replayBtn.id = 'ktt-replay-intro-btn';
        replayBtn.type = 'button';
        replayBtn.textContent = KTT_INTRO_CONFIG.replayText;
        document.body.appendChild(replayBtn);

        canvas = document.getElementById('ktt-tear-particles');
        ctx = canvas.getContext('2d');
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        overlay.addEventListener('click', function (e) {
            if (e.target.closest('.ktt-intro-skip')) {
                triggerTear(true);
            } else {
                triggerTear(false);
            }
        });

        overlay.addEventListener('wheel', function () {
            triggerTear(false);
        }, { passive: true });

        window.addEventListener('keydown', function (e) {
            if (!isTorn && (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape')) {
                e.preventDefault();
                triggerTear(e.key === 'Escape');
            }
        });

        replayBtn.addEventListener('click', replayIntro);
    }

    function resizeCanvas() {
        if (!canvas) return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function spawnPaperParticles() {
        particles = [];
        var w = window.innerWidth;
        var h = window.innerHeight;
        var colors = ['#fff4dc', '#ffffff', '#008446', '#e5d3a7'];
        for (var i = 0; i < 48; i++) {
            var t = i / 48;
            var seamX = w * (0.34 + t * 0.24); // diagonal seam matching the real SVG tear
            var seamY = h * t;
            var side = i % 2 === 0 ? -1 : 1;
            particles.push({
                x: seamX + (Math.random() - 0.5) * 24,
                y: seamY + (Math.random() - 0.5) * 24,
                vx: side * (2.5 + Math.random() * 6.5),
                vy: (Math.random() - 0.5) * 4.5 - 1.2,
                size: 4 + Math.random() * 8,
                rot: Math.random() * Math.PI * 2,
                vrot: (Math.random() - 0.5) * 0.25,
                alpha: 1,
                color: colors[i % colors.length]
            });
        }
        animateParticles();
    }

    function animateParticles() {
        if (!ctx || !canvas) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        var alive = false;
        for (var i = 0; i < particles.length; i++) {
            var p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.14;
            p.rot += p.vrot;
            p.alpha -= 0.014;
            if (p.alpha > 0.02) {
                alive = true;
                ctx.save();
                ctx.globalAlpha = p.alpha;
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rot);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
                ctx.restore();
            }
        }
        if (alive) {
            animFrame = requestAnimationFrame(animateParticles);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }

    function triggerTear(instant) {
        if (isTorn) return;
        isTorn = true;
        if (autoTimer) {
            clearTimeout(autoTimer);
            autoTimer = null;
        }

        if (instant) {
            overlay.classList.add('is-tearing');
            finishIntro(450);
            return;
        }

        overlay.classList.add('is-shaking');
        setTimeout(function () {
            overlay.classList.remove('is-shaking');
            overlay.classList.add('is-tearing');
            spawnPaperParticles();
            finishIntro(1500);
        }, 220);
    }

    function finishIntro(delayMs) {
        setTimeout(function () {
            overlay.classList.add('is-done');
            document.body.classList.remove('ktt-intro-locked');
            if (replayBtn) replayBtn.classList.add('is-visible');
        }, delayMs);
    }

    function replayIntro() {
        isTorn = false;
        if (animFrame) cancelAnimationFrame(animFrame);
        if (ctx && canvas) ctx.clearRect(0, 0, canvas.width, canvas.height);
        overlay.classList.remove('is-done', 'is-tearing', 'is-shaking');
        document.body.classList.add('ktt-intro-locked');
        if (replayBtn) replayBtn.classList.remove('is-visible');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        scheduleAutoTear();
    }

    function scheduleAutoTear() {
        if (autoTimer) clearTimeout(autoTimer);
        if (KTT_INTRO_CONFIG.autoPlayDelayMs > 0) {
            autoTimer = setTimeout(function () {
                triggerTear(false);
            }, KTT_INTRO_CONFIG.autoPlayDelayMs);
        }
    }

    function initIntro() {
        document.body.classList.add('ktt-intro-locked');
        buildIntroDOM();
        scheduleAutoTear();
    }

    if (document.body) {
        initIntro();
    } else {
        document.addEventListener('DOMContentLoaded', initIntro);
    }
})();
