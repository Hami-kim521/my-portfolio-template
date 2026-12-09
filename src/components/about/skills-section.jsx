import { memo, useMemo } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';

import { getCategoryColor, groupSkillsByCategory } from '../../utils/skills';
import SkillCard from './skill-card';

/**
 * SkillsSection 컴포넌트 - 스킬 카드 그리드 (카테고리는 카드의 색과 라벨로 구분)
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
  // 카테고리 색 순서는 카테고리가 처음 나온 순서로 정한다.
  const categories = useMemo(
    () => groupSkillsByCategory(skills).map(([category]) => category),
    [skills],
  );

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
        scrollMarginTop: { xs: 68, sm: 76 },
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
        <Box
          component="ul"
          aria-label="스킬 목록"
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: 1.5,
            m: 0,
            p: 0,
          }}
        >
          {skills.map((skill) => (
            <SkillCard
              key={skill.id}
              skill={skill}
              color={getCategoryColor(skill.category, categories.indexOf(skill.category))}
            />
          ))}
        </Box>
      </CardContent>
    </Card>
  );
}

export default memo(SkillsSection);
