import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';

import { prefersReducedMotion } from '../../lib/smooth-scroll';
import LineReveal from '../ui/line-reveal';

const BASE = import.meta.env.BASE_URL;

/** 히어로 문구 - 소개 내용이 바뀌면 여기만 고치면 된다. */
const HERO_CONTENT = {
  title: '김하미 — 프론트엔드 개발자 · 웹디자이너',
  role: ['FRONT-END DEVELOPER', '& WEB DESIGNER'],
  nowTop: 'Now',
  nowRow: ['FRONT-END', '& WEB DESIGN'],
  badgeValue: '3+',
  badgeLabel: ['WEB TEACHER', '3+ YEARS'],
};

/** 레퍼런스 Next Race 카드의 노치 외곽선 (119 x 244) */
const NOTCH_PATH =
  'M118.5 6v232a5.5 5.5 0 0 1-5.5 5.5H6A5.5 5.5 0 0 1 .5 238V25A5.5 5.5 0 0 1 6 19.5h46.346c4.695 0 9.167-2 12.297-5.498l7.46-8.337A15.5 15.5 0 0 1 83.653.5H113a5.5 5.5 0 0 1 5.5 5.5Z';

/**
 * HeroSection 컴포넌트 - 첫 화면 (레퍼런스 Lando Norris 히어로 구성)
 * 등고선 배경 위에 큰 인물 컷아웃, 마우스를 따라 회전하는 머리와 커서 reveal, 왼쪽 아래 노치 카드.
 * 스크롤하면 인물이 천천히 확대되고, 다음 섹션이 위로 덮는다.
 *
 * Example usage:
 * <HeroSection />
 */
export default function HeroSection() {
  const trackRef = useRef(null);
  const [isIntroDone, setIsIntroDone] = useState(false);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const q = (selector) => track.querySelector(selector);
    const isReduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      if (isReduced) {
        setIsIntroDone(true);
        return;
      }

      // 처음 열릴 때: 인물이 아래에서 올라오고, 카드와 문구가 이어서 나타난다.
      gsap
        .timeline({ defaults: { ease: 'power3.out' }, onComplete: () => setIsIntroDone(true) })
        .from(q('.hm-hero__topo'), { opacity: 0, duration: 1.4 }, 0)
        .from(q('.hm-hero__portrait'), { yPercent: 7, opacity: 0, duration: 1.5 }, 0.1)
        .from(q('.hm-hero__now'), { y: 40, opacity: 0, duration: 0.9 }, 0.9)
        .from(q('.hm-hero__role'), { y: 20, opacity: 0, duration: 0.9 }, 1.0);

      // 스크롤: 인물이 천천히 커지고 위로 올라간다 (다음 섹션이 덮는 동안)
      gsap.to(q('.hm-hero__portrait'), {
        scale: 1.12,
        yPercent: -4,
        ease: 'none',
        scrollTrigger: { trigger: track, start: 'top top', end: 'bottom bottom', scrub: true },
      });

      // 마우스 인터랙션 (레퍼런스와 동일한 구조)
      // 1) 정규화한 마우스(-1~1)를 감쇠(damp)로 따라가며, 머리가 최대 약 4.3° 회전한다.
      // 2) 스크롤이 내려갈수록 상하 회전은 줄어든다. 가로 768px 이하에서는 상하 회전이 없다.
      // 3) 커서가 지나간 자리에서 운동하는 모습(Off)이 드러난다. 빠르게 움직일수록 범위가 커진다.
      // 4) 왼쪽 아래 카드에 올리면 운동하는 모습이 1.5초 expo.inOut로 전체가 나타나고 머리 움직임은 멈춘다.
      if (window.matchMedia('(pointer: fine)').matches) {
        const rig = q('.hm-hero__rig');
        const workout = q('.hm-hero__workout');
        const portrait = q('.hm-hero__portrait');
        const nowCard = q('.hm-hero__now');
        const hero = q('.hm-hero');
        const MOVE_INTENSITY = 0.075 * (180 / Math.PI); // 레퍼런스 0.075rad ≈ 4.3°
        const state = { tx: 0, ty: 0, x: 0, y: 0, cx: 0, cy: 0, px: 0, py: 0, pace: 0, reveal: 1, full: 0, scroll: 0 };
        const damp = (from, to, lambda, dt) => from + (to - from) * (1 - Math.exp(-lambda * dt));

        const onMove = (event) => {
          state.tx = (event.clientX / window.innerWidth - 0.5) * 2;
          state.ty = (event.clientY / window.innerHeight - 0.5) * 2;
          const rect = hero.getBoundingClientRect();
          state.px = event.clientX - rect.left;
          state.py = event.clientY - rect.top;
        };

        const onTick = (_time, deltaMs) => {
          const dt = Math.min(deltaMs, 50) / 1000;
          state.x = damp(state.x, state.tx, 3.2, dt);
          state.y = damp(state.y, state.ty, 3.2, dt);
          state.scroll = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.4)));
          const canTilt = window.innerWidth > 768;
          const rotY = state.x * MOVE_INTENSITY * state.reveal;
          const rotX = canTilt ? -state.y * MOVE_INTENSITY * state.reveal * (1 - state.scroll) : 0;
          gsap.set(rig, { rotationY: rotY, rotationX: rotX, x: state.x * 0.02 * 700 * state.reveal });
          // 전체 reveal 중에는 기본 프로필이 사라진다.
          portrait.style.opacity = state.full > 0.001 ? String(1 - state.full) : '';

          // 커서 reveal: 위치는 늦게 따라오고, 빠르게 움직일수록 커진다.
          const dx = state.px - state.cx;
          const dy = state.py - state.cy;
          state.pace = damp(state.pace, Math.min(1, Math.hypot(dx, dy) / 120), 3, dt);
          state.cx = damp(state.cx, state.px, 6, dt);
          state.cy = damp(state.cy, state.py, 6, dt);
          const radius = Math.max(state.pace * 360, state.full * window.innerWidth * 1.4);
          workout.style.setProperty('--cx', `${state.cx.toFixed(1)}px`);
          workout.style.setProperty('--cy', `${state.cy.toFixed(1)}px`);
          workout.style.setProperty('--cr', `${radius.toFixed(1)}px`);
        };

        const onEnter = () => {
          gsap.to(state, { full: 1, duration: 1.5, ease: 'expo.inOut', overwrite: true });
          gsap.to(state, { reveal: 0, duration: 1.5, ease: 'power1.inOut' });
        };
        const onLeave = () => {
          gsap.to(state, { full: 0, duration: 1, ease: 'expo.inOut', overwrite: true });
          gsap.to(state, { reveal: 1, duration: 1, ease: 'power1.inOut' });
        };

        window.addEventListener('pointermove', onMove);
        gsap.ticker.add(onTick);
        nowCard.addEventListener('mouseenter', onEnter);
        nowCard.addEventListener('mouseleave', onLeave);
        return () => {
          window.removeEventListener('pointermove', onMove);
          gsap.ticker.remove(onTick);
          nowCard.removeEventListener('mouseenter', onEnter);
          nowCard.removeEventListener('mouseleave', onLeave);
        };
      }
      return undefined;
    }, track);

    return () => ctx.revert();
  }, []);

  const { title, role, nowTop, nowRow, badgeValue, badgeLabel } = HERO_CONTENT;

  return (
    <div className="hm-hero-track" ref={trackRef}>
      <section id="hero" className="hm-hero" data-theme="light" aria-labelledby="hero-title">
        <h1 id="hero-title" className="sr-only">
          {title}
        </h1>

        <div className="hm-topo hm-hero__topo" aria-hidden="true" />

        <div className="hm-hero__stage">
          <div className="hm-hero__rig">
            <img
              className="hm-hero__portrait"
              src={`${BASE}profile-cutout.webp`}
              alt="김하미의 일러스트 프로필: 흰 셔츠를 입고 스툴에 앉아 미소 짓는 모습"
              width="1100"
              height="1889"
              fetchPriority="high"
              decoding="async"
            />
            {/* Off 모습: 머리띠를 하고 운동복을 입은 모습이 커서가 지나가는 곳에서만 드러난다 (얼굴이 메인 프로필과 겹친다) */}
            <div className="hm-hero__workout" aria-hidden="true">
              <img src={`${BASE}profile-workout.webp`} alt="" width="330" height="660" decoding="async" />
            </div>
          </div>
        </div>

        {/* 왼쪽 아래 노치 카드 (레퍼런스의 Next Race 카드) */}
        <div className="hm-hero__now">
          <svg className="hm-hero__now-outline" viewBox="0 0 119 244" fill="none" aria-hidden="true">
            <path d={NOTCH_PATH} stroke="currentColor" />
          </svg>
          <div className="hm-hero__now-top hm-eyebrow">
            <LineReveal isActive={isIntroDone} delay={0.1}>
              {nowTop}
            </LineReveal>
          </div>
          <div className="hm-hero__now-row">
            {nowRow.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>
          <div className="hm-hero__now-line" />
          <div className="hm-hero__now-badge">
            <span className="hm-hero__now-medal" aria-hidden="true">
              {badgeValue}
            </span>
            <span className="hm-eyebrow hm-hero__now-label">
              {badgeLabel.map((line) => (
                <LineReveal key={line} isActive={isIntroDone} delay={0.3}>
                  {line}
                </LineReveal>
              ))}
            </span>
          </div>
        </div>

        {/* 오른쪽 아래 역할 문구 + 스크롤 안내 */}
        <div className="hm-hero__role hm-eyebrow">
          {role.map((line) => (
            <span key={line}>{line}</span>
          ))}
          <span className="hm-hero__scroll">Scroll</span>
        </div>
      </section>
    </div>
  );
}
