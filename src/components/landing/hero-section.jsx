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

/** 머리 위에 떠 있는 와이어프레임 돔 (레퍼런스의 헬멧 메쉬 느낌) */
function WireframeDome() {
  const meridianRadii = [0.8, 0.55, 0.28];
  const parallelHeights = [0.22, 0.44, 0.66, 0.86];
  return (
    <svg
      className="hm-hero__dome-svg"
      viewBox="-100 -60 200 70"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.35"
      aria-hidden="true"
    >
      <path d="M-98 0A98 56 0 0 1 98 0" strokeWidth="0.6" />
      <path d="M0 0V-56" />
      {meridianRadii.map((r) => (
        <path key={r} d={`M${-98 * r} 0A${98 * r} 56 0 0 1 ${98 * r} 0`} />
      ))}
      {parallelHeights.map((p) => {
        const half = 98 * Math.sqrt(1 - p * p);
        const y = -56 * p;
        return <path key={p} d={`M${-half} ${y}Q0 ${y + 9} ${half} ${y}`} />;
      })}
    </svg>
  );
}

/**
 * HeroSection 컴포넌트 - 첫 화면 (레퍼런스 Lando Norris 히어로 구성)
 * 등고선 배경 위에 큰 인물 컷아웃, 마우스를 따라 움직이는 패럴랙스, 왼쪽 아래 노치 카드.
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
        .from(q('.hm-hero__dome'), { opacity: 0, scale: 0.85, duration: 1.2 }, 0.7)
        .from(q('.hm-hero__now'), { y: 40, opacity: 0, duration: 0.9 }, 0.9)
        .from(q('.hm-hero__role'), { y: 20, opacity: 0, duration: 0.9 }, 1.0);

      // 스크롤: 인물이 천천히 커지고 위로 올라간다 (다음 섹션이 덮는 동안)
      gsap.to(q('.hm-hero__portrait'), {
        scale: 1.12,
        yPercent: -4,
        ease: 'none',
        scrollTrigger: { trigger: track, start: 'top top', end: 'bottom bottom', scrub: true },
      });

      // 마우스 패럴랙스: 인물은 반대로, 배경은 느리게, 돔은 커서를 따라간다.
      if (window.matchMedia('(pointer: fine)').matches) {
        const rig = q('.hm-hero__rig');
        const topo = q('.hm-hero__topo');
        const dome = q('.hm-hero__dome');
        const rigX = gsap.quickTo(rig, 'x', { duration: 1.1, ease: 'power3.out' });
        const rigY = gsap.quickTo(rig, 'y', { duration: 1.1, ease: 'power3.out' });
        const rigR = gsap.quickTo(rig, 'rotationY', { duration: 1.3, ease: 'power3.out' });
        const topoX = gsap.quickTo(topo, 'x', { duration: 1.6, ease: 'power3.out' });
        const topoY = gsap.quickTo(topo, 'y', { duration: 1.6, ease: 'power3.out' });
        const domeX = gsap.quickTo(dome, 'x', { duration: 0.8, ease: 'power3.out' });
        const domeY = gsap.quickTo(dome, 'y', { duration: 0.8, ease: 'power3.out' });
        const domeR = gsap.quickTo(dome, 'rotation', { duration: 0.8, ease: 'power3.out' });

        const onMove = (event) => {
          const nx = (event.clientX / window.innerWidth - 0.5) * 2;
          const ny = (event.clientY / window.innerHeight - 0.5) * 2;
          rigX(nx * -16);
          rigY(ny * -8);
          rigR(nx * 3.5);
          topoX(nx * 28);
          topoY(ny * 18);
          domeX(nx * 26);
          domeY(ny * 12);
          domeR(nx * 4);
        };
        window.addEventListener('pointermove', onMove);
        return () => window.removeEventListener('pointermove', onMove);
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
            <div className="hm-hero__dome" aria-hidden="true">
              <WireframeDome />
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
