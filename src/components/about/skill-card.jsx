import { memo } from 'react';
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';

import SkillIcon from './skill-icon';

/**
 * SkillCard 컴포넌트 - 아이콘 + 기술명 카드 (호버/터치 시 설명 툴팁)
 *
 * Props:
 * @param {object} skill - { name, description } [Required]
 * @param {string} color - 카테고리 색 [Required]
 *
 * Example usage:
 * <SkillCard skill={skill} color="#4E8A4A" />
 */
function SkillCard({ skill, color }) {
  const { name, description } = skill;

  return (
    <Tooltip title={description || name} enterTouchDelay={0} arrow placement="top">
      <Box
        component="li"
        tabIndex={0}
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          p: 1.5,
          listStyle: 'none',
          bgcolor: 'var(--color-bg-secondary)',
          border: '1px solid var(--color-border)',
          borderLeft: `4px solid ${color}`,
          borderRadius: 1.5,
          fontWeight: 600,
          cursor: 'default',
          '&:hover, &:focus-visible': { borderColor: color, outline: 'none' },
        }}
      >
        <SkillIcon name={name} />
        {name}
      </Box>
    </Tooltip>
  );
}

export default memo(SkillCard);
