import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';

import getTechIcon from '../../utils/tech-icons';

/** 어두운 배경에서도 보이도록 검정 로고는 글자색을 사용한다. */
const getColor = (hex) => (hex === '000000' ? 'var(--color-text-primary)' : `#${hex}`);

function TechIcon({ name, size }) {
  const icon = getTechIcon(name);
  if (!icon) {
    return (
      <Box component="span" aria-hidden sx={{ fontSize: size * 0.6, fontWeight: 700 }}>
        {name.slice(0, 2)}
      </Box>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={getColor(icon.hex)} aria-hidden>
      <path d={icon.path} />
    </svg>
  );
}

/**
 * TechStack 컴포넌트 - 기술 스택 아이콘 목록
 *
 * Props:
 * @param {string[]} items - 기술 이름 배열 [Required]
 * @param {boolean} showLabel - 아이콘 옆에 이름 표시 [Optional, 기본값: false]
 *
 * Example usage:
 * <TechStack items={['React', 'Supabase']} />
 */
export default function TechStack({ items, showLabel = false }) {
  const size = showLabel ? 20 : 18;

  return (
    <Box
      component="ul"
      aria-label="기술 스택"
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: showLabel ? 'center' : 'flex-start',
        gap: showLabel ? 1 : 0.5,
        m: 0,
        p: 0,
        listStyle: 'none',
      }}
    >
      {items.map((name) => (
        <Tooltip key={name} title={showLabel ? '' : name} enterTouchDelay={0} arrow>
          <Box
            component="li"
            aria-label={name}
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 0.75,
              minWidth: 28,
              height: showLabel ? 36 : 28,
              px: showLabel ? 1.5 : 0,
              border: '1px solid var(--color-border)',
              borderRadius: 1.5,
              fontSize: 14,
            }}
          >
            <TechIcon name={name} size={size} />
            {showLabel && name}
          </Box>
        </Tooltip>
      ))}
    </Box>
  );
}
