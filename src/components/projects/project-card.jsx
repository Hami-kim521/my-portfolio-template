import Box from '@mui/material/Box';
import Card from '@mui/material/Card';

import Contribution from './contribution';
import FitText from './fit-text';
import ProjectActions from './project-actions';
import ProjectThumbnail from './project-thumbnail';
import TechStack from './tech-stack';

/** 글자를 자르지 않고 단어 단위로 줄바꿈 (아주 긴 단어만 중간에서 나눔) */
const FULL_TEXT = { wordBreak: 'keep-all', overflowWrap: 'anywhere', lineHeight: 1.4 };

/**
 * ProjectCard 컴포넌트 - 슬라이드에 들어가는 프로젝트 썸네일 카드
 *
 * Props:
 * @param {object} project - 프로젝트 데이터 [Required]
 *
 * Example usage:
 * <ProjectCard project={project} />
 */
export default function ProjectCard({ project }) {
  return (
    <Card
      component="article"
      variant="outlined"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        minWidth: 0,
        textAlign: 'left',
        bgcolor: 'var(--color-bg-primary)',
        borderColor: 'var(--color-border)',
        borderRadius: 2,
        transition: 'transform 0.2s, box-shadow 0.2s',
        // 호버 확대는 마우스 환경에서만, 터치 환경에서는 눌림 효과
        '@media (hover: hover)': {
          '&:hover': { transform: 'scale(1.05)', boxShadow: 6 },
        },
        '@media (hover: none)': {
          '&:active': { transform: 'scale(0.97)' },
        },
        '@media (prefers-reduced-motion: reduce)': {
          transition: 'none',
          '&:hover, &:active': { transform: 'none' },
        },
      }}
    >
      <ProjectThumbnail url={project.thumbnail_url} title={project.title} />
      <Box
        sx={{ display: 'flex', flexDirection: 'column', flex: 1, gap: 1, p: { xs: 0.75, sm: 1.25 } }}
      >
        {/* 프로젝트명은 항상 한 줄 (높이를 고정해 카드끼리 줄을 맞춤) */}
        <Box component="h3" sx={{ m: 0, fontSize: 15, lineHeight: '22px', height: 22 }}>
          <FitText>{project.title}</FitText>
        </Box>
        <Box component="p" sx={{ ...FULL_TEXT, m: 0, fontSize: 13 }}>
          {project.description}
        </Box>
        <TechStack items={project.tech_stack} />
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 'auto' }}>
          <Contribution value={project.contribution} />
          <ProjectActions project={project} />
        </Box>
      </Box>
    </Card>
  );
}
