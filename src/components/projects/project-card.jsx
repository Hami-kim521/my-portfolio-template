import Box from '@mui/material/Box';
import Card from '@mui/material/Card';

import Contribution from './contribution';
import ProjectActions from './project-actions';
import ProjectThumbnail from './project-thumbnail';
import TechStack from './tech-stack';

/** 한 줄을 넘으면 말줄임표로 표시 */
const ONE_LINE = { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' };

/**
 * ProjectCard 컴포넌트 - 슬라이드에 들어가는 프로젝트 썸네일 카드
 *
 * Props:
 * @param {object} project - 프로젝트 데이터 [Required]
 * @param {boolean} isEager - 썸네일 즉시 로딩 [Optional, 기본값: false]
 *
 * Example usage:
 * <ProjectCard project={project} />
 */
export default function ProjectCard({ project, isEager = false }) {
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
      <ProjectThumbnail url={project.thumbnail_url} title={project.title} isEager={isEager} />
      <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, gap: 1, p: 1.25 }}>
        <Box component="h3" title={project.title} sx={{ ...ONE_LINE, m: 0, fontSize: 15 }}>
          {project.title}
        </Box>
        <Box component="p" title={project.description} sx={{ ...ONE_LINE, m: 0, fontSize: 13 }}>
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
