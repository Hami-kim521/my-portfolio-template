import Box from '@mui/material/Box';

import ProjectSlider from '../components/projects/project-slider';
import ProjectStatus from '../components/projects/project-status';
import useProjects from '../hooks/use-projects';

/**
 * ProjectsPage - 프로젝트 슬라이드 목록
 */
export default function ProjectsPage() {
  const { projects, isLoading, hasError, retry } = useProjects();

  let content = <ProjectSlider projects={projects} />;
  if (isLoading) content = <ProjectStatus isLoading />;
  else if (hasError) {
    content = <ProjectStatus message="프로젝트를 불러오지 못했어요." onRetry={retry} />;
  } else if (projects.length === 0) {
    content = <ProjectStatus message="아직 등록된 프로젝트가 없어요." />;
  }

  return (
    <Box component="section" sx={{ width: '100%', minWidth: 0, textAlign: 'center' }}>
      <Box
        component="h2"
        sx={{
          m: 0,
          mb: 1,
          fontSize: { xs: '1.5rem', md: '2rem' },
          color: 'var(--color-text-secondary)',
        }}
      >
        Projects
      </Box>
      <Box component="p" sx={{ m: 0, mb: 2 }}>
        직접 만들고 배포한 작업들이에요.
      </Box>
      {content}
    </Box>
  );
}
