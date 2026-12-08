import { useEffect, useState } from 'react';

/**
 * useActiveSection - 화면 위쪽에서 30% 지점에 걸쳐 있는 섹션의 id 를 돌려준다. (스크롤 위치 추적)
 *
 * Props:
 * @param {string[]} ids - 추적할 섹션 id 목록 [Required]
 * @param {boolean} isEnabled - false 이면 추적하지 않는다 [Required]
 * @returns {string|null} 현재 섹션 id (아직 모르면 null)
 *
 * Example usage:
 * const activeId = useActiveSection(['hero', 'about-me'], true);
 */
export default function useActiveSection(ids, isEnabled) {
  const [activeId, setActiveId] = useState(null);
  const key = ids.join(',');

  useEffect(() => {
    if (!isEnabled) return undefined;
    const elements = key
      .split(',')
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      // 화면 위에서 30% 높이의 가는 띠를 지나가는 섹션을 현재 섹션으로 본다.
      { rootMargin: '-30% 0px -69% 0px' },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [key, isEnabled]);

  return isEnabled ? activeId : null;
}
