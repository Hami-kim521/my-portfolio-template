import CodeIcon from '@mui/icons-material/Code';

import getTechIcon from '../../utils/tech-icons';

/** 어두운 배경에서도 보이도록 검정 로고는 글자색을 사용한다. */
const getColor = (hex) => (hex === '000000' ? 'var(--color-text-primary)' : `#${hex}`);

/**
 * SkillIcon 컴포넌트 - 프로그램/언어의 공식 로고 아이콘 (등록되지 않은 기술은 기본 코드 아이콘)
 * 로고는 utils/tech-icons.js 에 등록된 기술 이름으로 찾는다.
 *
 * Props:
 * @param {string} name - 기술명 [Required]
 * @param {number} size - 아이콘 크기(px) [Optional, 기본값: 28]
 *
 * Example usage:
 * <SkillIcon name="React" size={32} />
 */
export default function SkillIcon({ name, size = 28 }) {
  const icon = getTechIcon(name);
  if (!icon) return <CodeIcon aria-hidden sx={{ fontSize: size }} />;

  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={getColor(icon.hex)} aria-hidden>
      <path d={icon.path} />
    </svg>
  );
}
