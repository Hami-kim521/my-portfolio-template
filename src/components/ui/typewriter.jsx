import { useEffect, useState } from 'react';

import useInView from '../../hooks/use-in-view';

/**
 * Typewriter 컴포넌트 - 화면에 보이면 글자를 한 글자씩 타이핑하고 커서를 깜빡인다.
 * (레퍼런스 Store 섹션 설명 문구 효과. 동작 줄이기 설정이면 전체를 바로 보여 준다.)
 *
 * Props:
 * @param {string} text - 타이핑할 문장 [Required]
 * @param {number} speed - 글자 간격(ms) [Optional, 기본값: 28]
 *
 * Example usage:
 * <Typewriter text="직접 만들고 배포한 작업들이에요." />
 */
export default function Typewriter({ text, speed = 28 }) {
  const [ref, isInView] = useInView(0.5);
  const isReduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView || isReduced) return undefined;
    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev >= text.length) {
          clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, speed);
    return () => clearInterval(timer);
  }, [isInView, isReduced, text, speed]);

  const shown = isReduced ? text : text.slice(0, count);

  return (
    <p ref={ref} className="hm-typewriter" aria-label={text}>
      <span aria-hidden="true">{shown}</span>
      <span className="hm-typewriter__caret" aria-hidden="true" />
    </p>
  );
}
