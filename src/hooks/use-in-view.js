import { useEffect, useRef, useState } from 'react';

/**
 * useInView - 요소가 화면에 처음 보이는 순간 true 가 된다. (한 번만)
 *
 * @param {number} threshold - 요소가 얼마나 보여야 하는지 (0~1) [Optional, 기본값: 0.3]
 * @returns {[React.RefObject, boolean]} [ref, 화면에 보였는지]
 *
 * Example usage:
 * const [ref, isInView] = useInView();
 */
export default function useInView(threshold = 0.3) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isInView];
}
