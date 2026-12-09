import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** 사용자가 "동작 줄이기"를 켰는지 */
export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis = null;

/**
 * Lenis 부드러운 스크롤을 시작하고 GSAP ScrollTrigger 와 연결한다. (레퍼런스 사이트와 같은 방식)
 * 동작 줄이기 설정이면 브라우저 기본 스크롤을 그대로 쓴다.
 *
 * @returns {function} 정리(cleanup) 함수
 */
export function startSmoothScroll() {
  if (prefersReducedMotion() || lenis) return () => {};

  const instance = new Lenis({ lerp: 0.09 });
  lenis = instance;
  instance.on('scroll', ScrollTrigger.update);
  const tick = (time) => instance.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(tick);
    instance.destroy();
    if (lenis === instance) lenis = null;
  };
}

/**
 * 요소(또는 y 좌표)로 스크롤한다. Lenis 가 없으면 브라우저 기본 스크롤을 쓴다.
 * @param {HTMLElement|number} target - 이동할 요소 또는 y 좌표
 * @param {{ immediate?: boolean }} options - immediate 가 true 면 애니메이션 없이 이동
 */
export function scrollToTarget(target, { immediate = false } = {}) {
  if (lenis) {
    lenis.scrollTo(target, {
      immediate,
      duration: 1.4,
      easing: (t) => 1 - (1 - t) ** 4,
    });
    return;
  }
  const behavior = immediate || prefersReducedMotion() ? 'auto' : 'smooth';
  if (typeof target === 'number') window.scrollTo({ top: target, behavior });
  else target.scrollIntoView({ behavior });
}

/** 메뉴가 열려 있는 동안 배경 스크롤을 잠근다. */
export function setScrollLocked(isLocked) {
  if (lenis) {
    if (isLocked) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = isLocked ? 'hidden' : '';
}
