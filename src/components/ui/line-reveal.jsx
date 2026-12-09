import useInView from '../../hooks/use-in-view';

/**
 * LineReveal 컴포넌트 - 라임색 바가 지나가면서 글자가 나타나는 아이브로우 텍스트
 * (레퍼런스의 data-anim-high="right, lime" 효과)
 *
 * Props:
 * @param {React.ReactNode} children - 보여줄 텍스트 [Required]
 * @param {boolean} isActive - true 로 주면 화면 진입을 기다리지 않고 바로 재생 [Optional]
 * @param {number} delay - 재생 지연(초) [Optional, 기본값: 0]
 *
 * Example usage:
 * <LineReveal>Message from Hami</LineReveal>
 */
export default function LineReveal({ children, isActive, delay = 0 }) {
  const [ref, isInView] = useInView(0.6);
  const isPlaying = isActive ?? isInView;

  return (
    <span
      ref={ref}
      className={`hm-reveal${isPlaying ? ' is-in' : ''}`}
      style={{ '--delay': `${delay}s` }}
    >
      <span className="hm-reveal__text">{children}</span>
      <i className="hm-reveal__bar" aria-hidden="true" />
    </span>
  );
}
