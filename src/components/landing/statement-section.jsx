import { Fragment, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

import { prefersReducedMotion } from '../../lib/smooth-scroll';

/** 선언문: 세리프 라임 단어는 [[...]] 로 표시한다. */
const STATEMENT =
  '[[Designing]] in Figma, [[shipping]] in React, writing code meant to be [[reused]]. Curious, clear and [[fearless]] on and off the screen.';
const SUPPORT =
  '디자인한 화면을 직접 코드로 구현하고, 재사용을 생각하는 효율적인 코드를 씁니다.\n웹 강사 3년의 소통 경험으로 팀의 언어를 맞춰갑니다.';

/** 문장을 단어 단위로 쪼갠다. */
const WORDS = STATEMENT.split(' ').map((raw) => {
  const isAccent = raw.includes('[[');
  return { text: raw.replace(/\[\[|\]\]/g, ''), isAccent };
});

/**
 * StatementSection 컴포넌트 - 큰 선언문 (레퍼런스의 "Redefining limits…" 섹션)
 * 스크롤하면 단어가 하나씩 밝아지고, 강조 단어는 라임 세리프체로 보인다.
 *
 * Example usage:
 * <StatementSection />
 */
export default function StatementSection() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const section = sectionRef.current;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelectorAll('.hm-statement__word'),
        { opacity: 0.16, yPercent: 20 },
        {
          opacity: 1,
          yPercent: 0,
          ease: 'none',
          stagger: 0.12,
          scrollTrigger: { trigger: section, start: 'top 70%', end: 'center 45%', scrub: 0.8 },
        },
      );
      gsap.from(section.querySelector('.hm-statement__support'), {
        opacity: 0,
        y: 24,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: section.querySelector('.hm-statement__support'), start: 'top 90%' },
      });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section id="statement" className="hm-statement" data-theme="dark" ref={sectionRef}>
      <p className="hm-statement__text">
        {WORDS.map(({ text, isAccent }, index) => (
          <Fragment key={`${text}-${index}`}>
            <span className={`hm-statement__word${isAccent ? ' is-serif' : ''}`}>{text}</span>{' '}
          </Fragment>
        ))}
      </p>
      <p className="hm-statement__support">{SUPPORT}</p>
    </section>
  );
}
