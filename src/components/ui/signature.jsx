/**
 * Signature 컴포넌트 - 손글씨 느낌의 서명 낙서 (레퍼런스의 사인 위치에 쓴다)
 *
 * Props:
 * @param {string} className - 크기/색을 지정할 클래스 [Optional]
 *
 * Example usage:
 * <Signature className="hm-story__sign" />
 */
export default function Signature({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 56"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8 40c6-20 12-32 15-30 3 2-5 24-8 34 6-14 14-22 20-20 4 1-6 14-4 18 6-6 14-14 18-12 3 2-4 12 0 12 8-2 16-14 22-12 3 1-1 10 3 10 10-2 18-16 30-18" />
      <path d="M72 46c14-4 28-4 42-8" />
    </svg>
  );
}
