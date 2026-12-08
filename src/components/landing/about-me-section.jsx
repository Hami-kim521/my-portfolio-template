import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';

import usePortfolio from '../../hooks/use-portfolio';
import BasicInfoCard from '../about/basic-info-card';
import StoryTabs from '../about/story-tabs';

/**
 * AboutMeSection 컴포넌트 - Home 페이지의 About Me 섹션
 * 제목, 기본 정보 카드, 모든 이야기(개발 스토리, 개발 철학, 개인적인 이야기)를 담은 탭 카드를 보여 준다.
 * 데이터는 PortfolioContext 에서 가져오므로 데이터가 바뀌면 바로 반영된다.
 *
 * Example usage:
 * <AboutMeSection />
 */
export default function AboutMeSection() {
  const { aboutMeData } = usePortfolio();

  return (
    <Box
      component="section"
      id="about-me"
      aria-labelledby="about-me-title"
      sx={{ scrollMarginTop: { xs: 88, sm: 76 } }}
    >
      <Box
        component="h2"
        id="about-me-title"
        sx={{
          m: 0,
          mb: { xs: 2, md: 3 },
          textAlign: 'center',
          fontSize: { xs: '1.5rem', md: '2rem' },
          color: 'var(--color-text-secondary)',
        }}
      >
        About Me
      </Box>
      <Stack spacing={{ xs: 2, md: 3 }}>
        <BasicInfoCard info={aboutMeData.basicInfo} />
        <StoryTabs sections={aboutMeData.sections} />
      </Stack>
    </Box>
  );
}
