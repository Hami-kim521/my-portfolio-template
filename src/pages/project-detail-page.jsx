import { useEffect } from 'react';
import { Link as RouterLink, useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

import Contribution from '../components/projects/contribution';
import FitText from '../components/projects/fit-text';
import ProjectActions from '../components/projects/project-actions';
import ProjectStatus from '../components/projects/project-status';
import ProjectThumbnail from '../components/projects/project-thumbnail';
import TechStack from '../components/projects/tech-stack';
import useProjects from '../hooks/use-projects';
import { formatDate } from '../utils/format-date';

/**
 * ProjectDetailPage - 프로젝트 상세 설명
 */
export default function ProjectDetailPage() {
  const { projectId } = useParams();
  const { projects, isLoading, hasError, retry } = useProjects();
  const project = projects.find((item) => String(item.id) === projectId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

  let content;
  if (isLoading) content = <ProjectStatus isLoading />;
  else if (hasError) {
    content = <ProjectStatus message="프로젝트를 불러오지 못했어요." onRetry={retry} />;
  } else if (!project) content = <ProjectStatus message="프로젝트를 찾을 수 없어요." />;
  else {
    content = (
      <Card
        component="article"
        variant="outlined"
        sx={{
          bgcolor: 'var(--color-bg-primary)',
          borderColor: 'var(--color-border)',
          borderTop: '2px solid var(--color-primary)',
          borderRadius: 2,
        }}
      >
        {/* 설명이 바로 보이도록 상세 화면의 이미지 크기를 제한 */}
        <Box sx={{ maxWidth: 560, mx: 'auto', pt: { xs: 0, sm: 3 } }}>
          <ProjectThumbnail
            key={project.id}
            url={project.thumbnail_url}
            title={project.title}
            width={1200}
            isEager
          />
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, p: { xs: 2, md: 4 } }}>
          <Box
            component="h2"
            sx={{
              m: 0,
              textAlign: 'center',
              fontSize: { xs: '1.5rem', md: '2rem' },
              color: 'var(--color-text-secondary)',
            }}
          >
            <FitText>{project.title}</FitText>
          </Box>
          <Box component="p" sx={{ m: 0, textAlign: 'center', lineHeight: 1.6 }}>
            {project.description}
          </Box>
          <TechStack items={project.tech_stack} showLabel />
          <Contribution value={project.contribution} />
          <Box sx={{ fontSize: 13, textAlign: 'center', wordBreak: 'break-all' }}>
            배포 주소: {project.detail_url}
            <br />
            마지막 수정: {formatDate(project.updated_at)}
          </Box>
          <ProjectActions project={project} showDetails={false} />
        </Box>
      </Card>
    );
  }

  return (
    <Box sx={{ width: '100%', minWidth: 0 }}>
      <Button
        component={RouterLink}
        to="/projects"
        color="inherit"
        startIcon={<ArrowBackIcon />}
        sx={{ mb: 2, textTransform: 'none' }}
      >
        프로젝트 목록
      </Button>
      {content}
    </Box>
  );
}
