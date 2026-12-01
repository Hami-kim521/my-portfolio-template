import Box from '@mui/material/Box';

import useProjects from '../../hooks/use-projects';
import ProjectSlider from '../projects/project-slider';
import ProjectStatus from '../projects/project-status';
import SectionCard from '../ui/section-card';

/**
 * ProjectsSection 컴포넌트 - Home 페이지의 Projects 섹션 (전체 프로젝트 슬라이드)
 * 상단 메뉴의 Projects 를 누르면 이 섹션으로 스크롤된다.
 *
 * Example usage:
 * <ProjectsSection />
 */
export default function ProjectsSection() {
  const { projects, isLoading, hasError, retry } = useProjects();

  let content = <ProjectSlider projects={projects} />;
  if (isLoading) content = <ProjectStatus isLoading />;
  else if (hasError) {
    content = <ProjectStatus message="프로젝트를 불러오지 못했어요." onRetry={retry} />;
  } else if (projects.length === 0) {
    content = <ProjectStatus message="아직 등록된 프로젝트가 없어요." />;
  }

  return (
    // 데스크톱에서는 카드 5~6개가 들어가도록 다른 섹션보다 넓게 펼친다.
    <Box
      sx={{
        '@media (min-width: 1200px)': {
          width: 'calc(100vw - 48px)',
          maxWidth: 1488,
          position: 'relative',
          left: '50%',
          transform: 'translateX(-50%)',
        },
      }}
    >
      <SectionCard id="projects" title="Projects" description="직접 만들고 배포한 작업들이에요.">
        {/* 모바일에서는 좌우 여백을 줄여 카드 폭을 확보 */}
        <Box sx={{ mt: 2, mx: { xs: -1, sm: 0 } }}>{content}</Box>
      </SectionCard>
    </Box>
  );
}
