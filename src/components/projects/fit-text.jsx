import { useLayoutEffect, useRef } from 'react';
import Box from '@mui/material/Box';

/**
 * FitText 컴포넌트 - 줄바꿈이나 말줄임표 없이 한 줄에 들어가도록 글자 크기를 줄인다.
 * 부모의 글자 크기가 최대 크기이며, 공간이 충분하면 그대로 표시한다.
 *
 * Props:
 * @param {string} children - 표시할 텍스트 [Required]
 *
 * Example usage:
 * <h3><FitText>프로젝트 이름</FitText></h3>
 */
export default function FitText({ children }) {
  const textRef = useRef(null);

  useLayoutEffect(() => {
    const text = textRef.current;
    const container = text.parentElement;

    const fit = () => {
      // 최대 크기로 되돌린 뒤 실제 너비를 재서 비율만큼 줄인다.
      text.style.fontSize = '';
      const available = container.clientWidth - 1;
      const needed = text.offsetWidth;
      if (needed <= available) return;
      const maxSize = parseFloat(getComputedStyle(container).fontSize);
      text.style.fontSize = `${Math.floor((maxSize * available * 10) / needed) / 10}px`;
    };

    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(container);
    // 웹 글꼴이 늦게 적용되면 너비가 달라지므로 다시 계산
    document.fonts.ready.then(fit);
    return () => observer.disconnect();
  }, [children]);

  return (
    <Box ref={textRef} component="span" sx={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
      {children}
    </Box>
  );
}
