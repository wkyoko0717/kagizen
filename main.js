/**
 * 鍵善良房 Rebranding — main.js
 * GSAP + ScrollTrigger animations
 */

'use strict';

/* ─── 1. GSAP セットアップ ─────────────────────────────── */
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

/* ─── 2. ローディングアニメーション ────────────────────── */
function initLoader() {
  const loader = document.getElementById('loader');
  const kanjis = document.querySelectorAll('.loader__kanji');
  const line = document.querySelector('.loader__line');
  const loaderEn = document.querySelector('.loader__en');
  const loaderYr = document.querySelector('.loader__year');

  const tl = gsap.timeline({
    onComplete: () => {
      document.body.classList.remove('is-loading');
      initHeroAnimation();
    }
  });

  // 漢字を一文字ずつフェードイン
  tl.to(kanjis, {
    opacity: 1,
    y: 0,
    duration: 0.7,
    stagger: 0.12,
    ease: 'power3.out'
  })
    // ラインを伸ばす
    .to(line, {
      width: 120,
      duration: 0.8,
      ease: 'power2.inOut'
    }, '-=0.2')
    // 英字・年号フェードイン
    .to([loaderEn, loaderYr], {
      opacity: 1,
      duration: 0.6,
      stagger: 0.15,
      ease: 'power2.out'
    }, '-=0.3')
    // 静止
    .to({}, { duration: 0.8 })
    // ローダー全体をフェードアウト
    .to(loader, {
      // yPercent: -100,
      opacity: 0,
      duration: 1.5,
      ease: 'power3.inOut'
    });

  tl.progress(1);//デバッグ用に停止中
}


/* ─── 3. ヒーローアニメーション ───────────────────────── */

function initHeroAnimation() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.to('.hero__label', { opacity: 1, y: 0, duration: 0.8 })
    .to('.hero__image', { opacity: 0.7, y: 0, duration: 1.5 }, '-=0.4')
    .to('.hero__title-ja', { opacity: 0.7, y: 0, duration: 1.0 }, '-=0.4')
    .to('.hero__subtitle', { opacity: 1, y: 0, duration: 0.7 }, '-=0.6')
    .to('.hero__tagline', { opacity: 1, y: 0, duration: 0.7 }, '-=0.5')
    .to('.hero__cta', { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')
    .to('.hero__vertical-text', { opacity: 1, x: 0, duration: 0.8 }, '-=0.6')
    .to('.hero__scroll-hint', { opacity: 1, duration: 0.6 }, '-=0.2')
    .to('.header__inner', { opacity: 1, y: 0, duration: 0.8 }, '-=0.4');
}

/* ─── 3-2. GSAP 花びらアニメーション ────────────────── */
function initGsapPetals() {
  const container = document.querySelector('.hero__gsap-petals');
  if (!container) return;

  const petalCount = 8; // リアルなやつはこれくらいが上品！

  for (let i = 0; i < petalCount; i++) {
    const petal = document.createElement('div');
    petal.classList.add('gsap-petal');
    container.appendChild(petal);

    // 初期状態：画面のあちこちにランダム配置
    gsap.set(petal, {
      x: gsap.utils.random(0, window.innerWidth),
      y: gsap.utils.random(-100, -800), // 画面の上の方からスタート
      opacity: gsap.utils.random(0.2, 0.8),
      rotation: gsap.utils.random(0, 360),
      // JS側でもサイズをランダムにするならここ（SCSSの30pxを基準に0.6倍〜1.2倍）
      scale: gsap.utils.random(0.2, 1.4)
    });

    animatePetal(petal);
  }

  function animatePetal(el) {
    // 下に落ちるメインの動き
    gsap.to(el, {
      y: window.innerHeight + 100,
      x: `+=${gsap.utils.random(-100, 100)}`,
      rotation: gsap.utils.random(360, 720),
      duration: gsap.utils.random(10, 15),
      ease: "none",
      onComplete: () => {
        // 下まで行ったらリセットしてループ
        gsap.set(el, { y: -100, x: gsap.utils.random(0, window.innerWidth) });
        animatePetal(el);
      }
    });

    // ひらひらさせる横揺れ
    gsap.to(el, {
      x: `+=${gsap.utils.random(-90, 90)}`,
      duration: gsap.utils.random(2, 4),
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  }
}

/* ─── 4. カスタムカーソル ──────────────────────────────── */
function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');

  if (!cursor || !follower) return;
  if (window.matchMedia('(pointer: coarse)').matches) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  // フォロワーは少し遅延して追従
  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // ホバー時の拡大
  const hoverTargets = document.querySelectorAll('a, button, .sweets__item, .gallery__item');
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('is-hovered');
      follower.classList.add('is-hovered');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('is-hovered');
      follower.classList.remove('is-hovered');
    });
  });
}


/* ─── 5. ヘッダースクロール制御 ───────────────────────── */
function initHeader() {
  const header = document.getElementById('header');
  if (!header) return;

  ScrollTrigger.create({
    start: 'top -80',
    onUpdate: (self) => {
      if (self.progress > 0) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }
  });
}


/* ─── 6. モバイルメニュー ──────────────────────────────── */
function initMobileMenu() {
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('mobileMenu');
  const links = document.querySelectorAll('.mobile-menu__link');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('is-open');
    toggle.classList.toggle('is-active');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('is-open');
      toggle.classList.remove('is-active');
      document.body.style.overflow = '';
    });
  });
}


/* ─── 7. スクロールリビール (data-scroll-reveal) ────── */
function initScrollReveal() {
  const elements = document.querySelectorAll('[data-scroll-reveal]');

  elements.forEach((el, i) => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      onEnter: () => el.classList.add('is-revealed'),
      once: true
    });
  });
}


/* ─── 8. パララックス効果 ──────────────────────────────── */
function initParallax() {
  // Statement セクションの画像パララックス
  const statementImg = document.querySelector('.statement__image--1 img');
  if (statementImg) {
    gsap.to(statementImg, {
      yPercent: -25,
      ease: 'none',
      scrollTrigger: {
        trigger: '.statement',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5
      }
    });
  }

  // About セクション 画像パララックス（重ね合わせの2枚に差分）
  const aboutImgMain = document.querySelector('.about__img--main img');
  const aboutImgSub = document.querySelector('.about__img--sub img');
  if (aboutImgMain) {
    gsap.to(aboutImgMain, {
      yPercent: -10,
      ease: 'none',
      scrollTrigger: {
        trigger: '.about',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 2
      }
    });
  }
  if (aboutImgSub) {
    gsap.to(aboutImgSub, {
      yPercent: -20,
      ease: 'none',
      scrollTrigger: {
        trigger: '.about',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      }
    });
  }

  // Interlude セクション - 背景スケール + パン
  const interludeBg = document.querySelector('.interlude__bg-inner');
  if (interludeBg) {
    gsap.fromTo(interludeBg,
      { scale: 1.05 },
      {
        scale: 1.12,
        ease: 'none',
        scrollTrigger: {
          trigger: '.interlude',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      }
    );
  }

  // 大きな背景テキストのパララックス
  const bgTexts = document.querySelectorAll('.about__bg-text, .history__bg-text, .footer__bg-text');
  bgTexts.forEach(txt => {
    gsap.to(txt, {
      xPercent: -40,
      ease: 'none',
      scrollTrigger: {
        trigger: txt.closest('section') || txt.parentElement,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 2
      }
    });
  });
}


/* ─── 9. ギャラリー アニメーション ──────────────────── */
function initGalleryAnimation() {
  const items = document.querySelectorAll('.gallery__item');

  items.forEach((item, i) => {
    gsap.fromTo(item,
      { opacity: 0, y: 60, scale: 0.97 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.0,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 85%',
          once: true
        },
        delay: (i % 3) * 0.12
      }
    );
  });
}


/* ─── 10. スイーツグリッド アニメーション ──────────── */
function initSweetsAnimation() {
  const items = document.querySelectorAll('.sweets__item');

  items.forEach((item, i) => {
    gsap.fromTo(item,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 88%',
          once: true
        },
        delay: i * 0.1
      }
    );
  });
}


/* ─── 11. ヒストリー タイムライン アニメーション ─── */
function initHistoryAnimation() {
  const events = document.querySelectorAll('.history__event');

  // タイムラインラインを上から伸ばす
  const line = document.querySelector('.history__timeline-line');
  if (line) {
    gsap.fromTo(line,
      { scaleY: 0 },
      {
        scaleY: 1,
        transformOrigin: 'top center',
        ease: 'none',
        scrollTrigger: {
          trigger: '.history__timeline',
          start: 'top 80%',
          end: 'bottom 80%',
          scrub: 1
        }
      }
    );
  }

  events.forEach((event, i) => {
    const year = event.querySelector('.history__event-year');
    const content = event.querySelector('.history__event-content');

    gsap.fromTo([year, content],
      { opacity: 0, x: (i % 2 === 0) ? -30 : 30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: event,
          start: 'top 85%',
          once: true
        }
      }
    );
  });
}


/* ─── 12. Statement セクション アニメーション ────── */
function initStatementAnimation() {
  const enLines = document.querySelectorAll('.statement__en');
  const divider = document.querySelector('.statement__divider');
  const jaText = document.querySelector('.statement__ja');

  if (enLines.length > 0) {
    gsap.fromTo(enLines,
      { opacity: 0, x: -40 },
      {
        opacity: 1,
        x: 0,
        duration: 1.0,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.statement',
          start: 'top 75%',
          once: true
        }
      }
    );
  }

  if (divider) {
    gsap.fromTo(divider,
      { width: 0 },
      {
        width: 60,
        duration: 0.8,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: divider,
          start: 'top 85%',
          once: true
        }
      }
    );
  }
}


/* ─── 13. Interlude テキスト アニメーション ────── */
function initInterludeAnimation() {
  const quote = document.querySelector('.interlude__quote-en');
  const line = document.querySelector('.interlude__quote-line');
  const ja = document.querySelector('.interlude__quote-ja');
  const vert = document.querySelector('.interlude__text-vertical');

  if (!quote) return;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '.interlude',
      start: 'top 65%',
      once: true
    }
  });

  tl.fromTo(vert,
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
  )
    .fromTo(quote,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1.0, ease: 'power3.out' },
      '-=0.4'
    )
    .fromTo(line,
      { scaleX: 0 },
      { scaleX: 1, transformOrigin: 'left center', duration: 0.6, ease: 'power2.inOut' },
      '-=0.3'
    )
    .fromTo(ja,
      { opacity: 0 },
      { opacity: 1, duration: 0.6 },
      '-=0.2'
    );
}


/* ─── 14. スムーズスクロール (nav リンク) ────────── */
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();

      gsap.to(window, {
        duration: 1.4,
        scrollTo: { y: target, offsetY: 80 },
        ease: 'power3.inOut'
      });
    });
  });
}


/* ─── 15. ヒーロー スクロール パララックス ──────── */
function initHeroParallax() {
  gsap.to('.hero__title-ja', {
    yPercent: 20,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.5
    }
  });

  gsap.to('.hero__tagline, .hero__cta', {
    yPercent: 15,
    // opacity: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: '50% top',
      scrub: 1
    }
  });
}


/* ─── 16. アクセスセクション アニメーション ──────── */
function initAccessAnimation() {
  const content = document.querySelector('.access__content');
  const mapArea = document.querySelector('.access__map-area');

  if (content) {
    gsap.fromTo(content,
      { opacity: 0, x: -40 },
      {
        opacity: 1, x: 0, duration: 1.0, ease: 'power3.out',
        scrollTrigger: { trigger: content, start: 'top 80%', once: true }
      }
    );
  }

  if (mapArea) {
    gsap.fromTo(mapArea,
      { opacity: 0, x: 40 },
      {
        opacity: 1, x: 0, duration: 1.0, ease: 'power3.out',
        scrollTrigger: { trigger: mapArea, start: 'top 80%', once: true }
      }
    );
  }
}


/* ─── 17. フッター アニメーション ──────────────────── */
function initFooterAnimation() {
  const logo = document.querySelector('.footer__logo');
  const divider = document.querySelector('.footer__divider');
  const bottom = document.querySelector('.footer__bottom');

  if (!logo) return;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '.footer',
      start: 'top 85%',
      once: true
    }
  });

  tl.fromTo(logo, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' })
    .fromTo(divider, { scaleX: 0 }, { scaleX: 1, transformOrigin: 'left', duration: 0.8, ease: 'power2.inOut' }, '-=0.3')
    .fromTo(bottom, { opacity: 0 }, { opacity: 1, duration: 0.6 }, '-=0.2');
}


/* ─── 18. リサイズ対応 ──────────────────────────────── */
function handleResize() {
  ScrollTrigger.refresh();
}

/* ─── 初期化 ────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // ローディング
  initLoader();
  initGsapPetals();

  // UI
  initCursor();
  initHeader();
  initMobileMenu();
  initSmoothScroll();

  // スクロール系（LoaderのonComplete後に呼ばれるものを除く）
  initScrollReveal();
  initParallax();
  initHeroParallax();
  initGalleryAnimation();
  initSweetsAnimation();
  initHistoryAnimation();
  initStatementAnimation();
  initInterludeAnimation();
  initAccessAnimation();
  initFooterAnimation();

  // リサイズ
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(handleResize, 200);
  });

  // 画像読み込み後にScrollTriggerをリフレッシュ
  window.addEventListener('load', () => {
    ScrollTrigger.refresh();
  });
});