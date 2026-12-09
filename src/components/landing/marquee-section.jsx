import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

import { prefersReducedMotion } from '../../lib/smooth-scroll';
import LineReveal from '../ui/line-reveal';

const BASE = import.meta.env.BASE_URL;

/** 마퀴에 흐르는 두 줄 문구 (serif = 라임 세리프, sans = 굵은 고딕) */
const ROWS = [
  { id: 'serif', className: 'is-serif', direction: 1, text: 'When I get stuck, I step away' },
  { id: 'sans', className: '', direction: -1, text: '막히면 잠시 딴짓하다 보면 아이디어가 떠올라요' },
];
const REPEAT = 4;

/**
 * MarqueeSection 컴포넌트 - "Message from Hami" (레퍼런스 Message from Lando 섹션)
 * 스크롤에 맞춰 두 줄 문구가 서로 반대 방향으로 흐르고, 가운데 사진 위에 라임색 낙서가 그려진다.
 *
 * Example usage:
 * <MarqueeSection />
 */
export default function MarqueeSection() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const scrollTrigger = { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.6 };

      section.querySelectorAll('.hm-marquee__track').forEach((track) => {
        const direction = Number(track.dataset.direction);
        gsap.fromTo(
          track,
          { x: -direction * 380 },
          { x: direction * 380, ease: 'none', scrollTrigger },
        );
      });

      gsap.fromTo(
        section.querySelector('.hm-marquee__photo'),
        { scale: 0.82, yPercent: 8 },
        { scale: 1, yPercent: 0, ease: 'none', scrollTrigger: { ...scrollTrigger, end: 'center center' } },
      );

      // 라임 낙서: pathLength 를 1 로 맞춘 선이 스크롤에 맞춰 그려진다.
      gsap.fromTo(
        section.querySelectorAll('.hm-marquee__scribble path'),
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          ease: 'none',
          stagger: 0.4,
          scrollTrigger: { ...scrollTrigger, start: 'top 55%', end: 'center 35%' },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="message" className="hm-marquee" data-theme="dark" ref={sectionRef}>
      <p className="hm-marquee__label hm-eyebrow">
        <LineReveal>Message from Hami</LineReveal>
      </p>

      <div className="hm-marquee__rows" aria-hidden="true">
        {ROWS.map(({ id, className, direction, text }) => (
          <div key={id} className={`hm-marquee__row ${className}`}>
            <div className="hm-marquee__track" data-direction={direction}>
              {Array.from({ length: REPEAT }, (_, index) => (
                <span key={index}>{text}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="sr-only">막히면 잠시 딴짓하다 보면 아이디어가 떠올라요. When I get stuck, I step away.</p>

      <figure className="hm-marquee__photo">
        <img
          src={`${BASE}profile-face.webp`}
          alt="환하게 웃고 있는 김하미의 일러스트 초상"
          width="640"
          height="758"
          loading="lazy"
          decoding="async"
        />
        <svg
          className="hm-marquee__scribble"
          viewBox="0 0 400 520"
          fill="none"
          stroke="var(--lime)"
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path pathLength="1" d="M330 14C270 110 150 270 40 480" />
          <path pathLength="1" d="M40 480C110 380 200 270 250 205C270 180 275 215 250 255C220 305 150 360 120 395" />
        </svg>
      </figure>
    </section>
  );
}
