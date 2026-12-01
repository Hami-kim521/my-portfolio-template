import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

import useProjects from '../../hooks/use-projects';
import ProjectSlider from '../projects/project-slider';
import ProjectStatus from '../projects/project-status';
import SectionCard from '../ui/section-card';

/** 홈에 보여줄 대표 프로젝트 수 (sort_order 가 앞선 순서) */
const FEATURED_COUNT = 4;

/**
 * ProjectsSection 컴포넌트 - Home 페이지의 Projects 섹션 (대표작 + 더 보기)
 *
 * Example usage:
 * <ProjectsSection />
 */
export default function ProjectsSection() {
  const { projects, isLoading, hasError, retry } = useProjects();

  let content = (
    <ProjectSlider
      projects={projects.slice(0, FEATURED_COUNT)}
      maxVisible={FEATURED_COUNT}
      eagerCount={0}
    />
  );
  if (isLoading) content = <ProjectStatus isLoading />;
  else if (hasError) {
    content = <ProjectStatus message="프로젝트를 불러오지 못했어요." onRetry={retry} />;
  } else if (projects.length === 0) {
    content = <ProjectStatus message="아직 등록된 프로젝트가 없어요." />;
  }

  return (
    <SectionCard id="projects" title="Projects" description="직접 만들고 배포한 작업들이에요.">
      {/* 모바일에서는 좌우 여백을 줄여 카드 폭을 확보 */}
      <Box sx={{ mt: 2, mx: { xs: -1, sm: 0 } }}>{content}</Box>
      <Button
        component={RouterLink}
        to="/projects"
        variant="contained"
        endIcon={<ArrowForwardIcon />}
        sx={{ mt: 1, textTransform: 'none' }}
      >
        더 보기
      </Button>
    </SectionCard>
  );
}
