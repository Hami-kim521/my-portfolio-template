import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

import { skillsData } from '../../data/about-me-data';
import { getCategoryColor, getMainSkills, groupSkillsByCategory } from '../../utils/skills';
import SkillCard from '../about/skill-card';
import SectionCard from '../ui/section-card';

/**
 * SkillTreeSection 컴포넌트 - Home 페이지의 Skills 섹션
 * isMain 이 true 인 메인 스킬을 로고 아이콘과 함께 보여 주고, 전체는 /about 에서 확인한다.
 *
 * Example usage:
 * <SkillTreeSection />
 */
export default function SkillTreeSection() {
  const mainSkills = getMainSkills(skillsData);
  // 카테고리 색은 About 탭과 같도록 전체 스킬 기준 순서로 정한다.
  const categories = groupSkillsByCategory(skillsData).map(([category]) => category);

  return (
    <SectionCard
      id="skill-tree"
      title="Skills"
      description="디자인에서 구현까지, 직접 다루는 도구들입니다."
      isAlt
    >
      <Box
        component="ul"
        aria-label="메인 스킬"
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
          gap: 1.5,
          m: 0,
          mt: 3,
          p: 0,
          textAlign: 'left',
        }}
      >
        {mainSkills.map((skill) => (
          <SkillCard
            key={skill.id}
            skill={skill}
            color={getCategoryColor(skill.category, categories.indexOf(skill.category))}
          />
        ))}
      </Box>
      <Button component={RouterLink} to="/about" variant="contained" sx={{ mt: 3 }}>
        전체 스킬 보기
      </Button>
    </SectionCard>
  );
}
