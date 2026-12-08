import { memo } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';

import { getCategoryColor, groupSkillsByCategory } from '../../utils/skills';
import SkillCard from './skill-card';

/**
 * SkillsSection 컴포넌트 - 카테고리별로 묶은 스킬 그리드
 * 그리드: 모바일 1열 / 태블릿 2열 / 데스크탑 3열. 숙련도(level)는 화면에 표시하지 않는다.
 *
 * Props:
 * @param {string} id - 섹션 id (메뉴 스크롤용) [Optional]
 * @param {object[]} skills - 스킬 목록 [Required]
 *
 * Example usage:
 * <SkillsSection id="skill-tree" skills={skillsData} />
 */
function SkillsSection({ id, skills }) {
  const groups = groupSkillsByCategory(skills);

  return (
    <Card
      component="section"
      id={id}
      aria-labelledby="skills-title"
      variant="outlined"
      sx={{
        bgcolor: 'var(--color-bg-secondary)',
        borderColor: 'var(--color-border)',
        borderTop: '2px solid var(--color-primary)',
        borderRadius: 2,
        scrollMarginTop: { xs: 120, sm: 76 },
      }}
    >
      <CardContent sx={{ p: { xs: 2, md: 4 } }}>
        <Box
          component="h2"
          id="skills-title"
          sx={{ m: 0, mb: 3, textAlign: 'center', fontSize: { xs: '1.5rem', md: '2rem' } }}
        >
          Skills
        </Box>

        <Stack spacing={3}>
          {groups.map(([category, items], index) => {
            const color = getCategoryColor(category, index);
            return (
              <Box key={category}>
                <Box
                  component="h3"
                  sx={{
                    m: 0,
                    mb: 1.5,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    fontSize: '1rem',
                  }}
                >
                  <Box
                    component="span"
                    aria-hidden
                    sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: color }}
                  />
                  {category}
                </Box>
                <Box
                  component="ul"
                  aria-label={`${category} 스킬`}
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                    gap: 1.5,
                    m: 0,
                    p: 0,
                  }}
                >
                  {items.map((skill) => (
                    <SkillCard key={skill.id} skill={skill} color={color} />
                  ))}
                </Box>
              </Box>
            );
          })}
        </Stack>
      </CardContent>
    </Card>
  );
}

export default memo(SkillsSection);
