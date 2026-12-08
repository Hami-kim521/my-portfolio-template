import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';

import usePortfolio from '../../hooks/use-portfolio';
import BasicInfoCard from '../about/basic-info-card';
import SectionCard from '../ui/section-card';

/**
 * AboutMeSection 컴포넌트 - Home 페이지의 About Me 섹션
 * 기본 정보 카드와 모든 콘텐츠 섹션(개발 스토리, 개발 철학, 개인적인 이야기)을 한 번에 보여 준다.
 * 데이터는 PortfolioContext 에서 가져오므로 데이터가 바뀌면 바로 반영된다.
 *
 * Example usage:
 * <AboutMeSection />
 */
export default function AboutMeSection() {
  const { aboutMeData } = usePortfolio();

  return (
    <Box component="section" id="about-me" sx={{ scrollMarginTop: { xs: 120, sm: 76 } }}>
      <Stack spacing={{ xs: 2, md: 3 }}>
        <BasicInfoCard info={aboutMeData.basicInfo} />
        {aboutMeData.sections.map(({ id, title, content }) => (
          <SectionCard key={id} id={id} title={title} description={content} />
        ))}
      </Stack>
    </Box>
  );
}
