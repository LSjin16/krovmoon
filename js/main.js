/* 모바일 메뉴 */
const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');
if (btn && nav) {
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
}

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 부드러운 스크롤 (Lenis) + GSAP — CDN이 실패해도 사이트는 정상 동작 */
if (window.gsap && window.ScrollTrigger && !reduce) {
  gsap.registerPlugin(ScrollTrigger);

  if (window.Lenis) {
    const lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  /* 메인 화면: 로고가 갈라지는 연출 (사이트의 유일한 큰 연출) */
  const a = document.querySelector('.slash-logo .a');
  const b = document.querySelector('.slash-logo .b');
  if (a && b) {
    gsap.from('.hero h1, .hero .lead, .hero .actions', { y: 30, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' });
    gsap.from([a, b], { scale: 0.9, opacity: 0, duration: 1.1, ease: 'power3.out' });
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 } });
    tl.to(a, { x: '-9%', y: '-9%', ease: 'none' }, 0).to(b, { x: '9%', y: '9%', ease: 'none' }, 0);
  }
}

/* 액막이 AI 체험 데모 (예시 문구, 실제 서비스 결과가 아닙니다) */
const screen = document.querySelector('.screen');
if (screen) {
  const phrases = {
    '연애운': ['어긋난 인연은 베고, 맞는 사람만 남깁니다', '망설임은 끊고, 먼저 연락하는 용기를 드려요'],
    '금전운': ['새는 돈은 막고, 들어올 돈은 열어둡니다', '충동 결제의 기운을 오늘 잘라냅니다'],
    '취업·시험': ['불안은 베고, 준비한 만큼만 믿으세요', '떨어질 걱정은 접고, 풀 수 있는 문제만 보세요'],
    '건강': ['무리한 기운은 내려놓고 푹 쉬세요', '피로의 액운은 오늘 밤에 자르고 잡니다'],
    '인간관계': ['불편한 말은 흘리고, 좋은 말만 담으세요', '나를 깎는 관계의 기운은 여기서 끊어요'],
  };
  const colors = ['붉은색', '흰색', '검은색', '금색', '남색'];
  const form = screen.querySelector('form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim() || '당신';
    const concern = form.concern.value;
    const list = phrases[concern];
    screen.querySelector('.who').textContent = `${name}님의 ${concern}`;
    screen.querySelector('.phrase').textContent = list[Math.floor(Math.random() * list.length)];
    screen.querySelector('.lucky-color').textContent = colors[Math.floor(Math.random() * colors.length)];
    screen.querySelector('.lucky-num').textContent = 1 + Math.floor(Math.random() * 45);
    screen.classList.add('done');
  });
  screen.querySelector('.again').addEventListener('click', () => screen.classList.remove('done'));
}
