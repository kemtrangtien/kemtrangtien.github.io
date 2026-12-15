/* =========================================================
   GSAP Animations — Kem Tràng Tiền Campaign
   ========================================================= */
(function () {
  function initCampaignAnimations() {
    if (typeof gsap === "undefined") return;

    if (typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }

    // 1. Hero Entrance Timeline
    var heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
    heroTl
      .from(".campaign-hero__pill", { y: -18, opacity: 0, duration: 0.6 })
      .from(".campaign-hero__kv", { scale: 0.92, y: 24, opacity: 0, duration: 0.8 }, "-=0.35")
      .from(".campaign-hero__cta-bar .campaign-btn", {
        y: 18,
        opacity: 0,
        stagger: 0.12,
        duration: 0.55
      }, "-=0.45");

    // 2. Melting Ice Cream Drip subtle elastic entrance
    gsap.from(".campaign-drip svg", {
      scaleY: 0.35,
      opacity: 0.7,
      duration: 0.9,
      ease: "elastic.out(1, 0.55)",
      scrollTrigger: typeof ScrollTrigger !== "undefined" ? {
        trigger: ".campaign-transition",
        start: "top 92%",
        once: true
      } : undefined
    });

    // 3. Curved S-Ribbon Continuous Marquee via SVG <textPath startOffset>
    var textPath = document.getElementById("campaign-s-textpath");
    if (textPath) {
      var marqueeTween = gsap.fromTo(
        textPath,
        { attr: { startOffset: "0%" } },
        {
          attr: { startOffset: "-50%" },
          duration: 18,
          ease: "none",
          repeat: -1
        }
      );

      // Pause/slow smoothly on hover for readability
      var ribbonEl = document.querySelector(".campaign-s-ribbon");
      if (ribbonEl) {
        ribbonEl.addEventListener("mouseenter", function () {
          gsap.to(marqueeTween, { timeScale: 0.25, duration: 0.4 });
        });
        ribbonEl.addEventListener("mouseleave", function () {
          gsap.to(marqueeTween, { timeScale: 1, duration: 0.4 });
        });
      }
    }

    // 4. Poster Showcase ScrollTrigger Reveals
    if (typeof ScrollTrigger !== "undefined") {
      gsap.from(".campaign-poster-frame", {
        y: 44,
        rotation: -2,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".campaign-showcase",
          start: "top 78%",
          once: true
        }
      });

      gsap.from(".washi-tape", {
        scale: 0.5,
        opacity: 0,
        stagger: 0.15,
        duration: 0.5,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: ".campaign-poster-frame",
          start: "top 80%",
          once: true
        }
      });

      gsap.from(".campaign-editorial > *", {
        y: 26,
        opacity: 0,
        stagger: 0.12,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".campaign-editorial",
          start: "top 80%",
          once: true
        }
      });

      gsap.from(".campaign-mini-card", {
        y: 28,
        scale: 0.96,
        opacity: 0,
        stagger: 0.15,
        duration: 0.65,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".campaign-mini-grid",
          start: "top 85%",
          once: true
        }
      });
    }

    // 5. Interactive "Rút quẻ Tràng Tiền" minigame popup
    var gameBtn = document.getElementById("btn-rut-que");
    if (gameBtn) {
      var queList = [
        { title: "Quẻ Đại Cát: Đứng Ăn Kem Cốm!", msg: "Hôm nay đứng ăn 1 que Kem Cốm Tràng Tiền ở sảnh 35 sẽ gặp chuyện vui bất ngờ. Mã ưu đãi: ANKHONGCANGHE" },
        { title: "Quẻ Ngon Khỏi Bàn: Vị Tuổi Thơ", msg: "Không cần bàn ghế cầu kỳ — rủ ngay hội bạn đi làm một que Đậu Xanh hoặc Sữa Dừa mát lạnh!" },
        { title: "Quẻ Trúng Tủ: Ốc Quế Giòn Tan", msg: "Năng lượng sảng khoái cả ngày! Ghé ngay quầy Kem Tràng Tiền gần nhất để thưởng thức." }
      ];
      gameBtn.addEventListener("click", function () {
        var pick = queList[Math.floor(Math.random() * queList.length)];
        if (typeof Swal !== "undefined") {
          Swal.fire({
            title: pick.title,
            text: pick.msg,
            confirmButtonText: "Chốt đơn đứng ăn ngay!",
            confirmButtonColor: "#006b35"
          });
        } else {
          alert(pick.title + "\n\n" + pick.msg);
        }
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCampaignAnimations);
  } else {
    initCampaignAnimations();
  }
})();
