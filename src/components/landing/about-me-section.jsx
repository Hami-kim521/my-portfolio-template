import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

import { aboutMeData } from '../../data/about-me-data';
import SectionCard from '../ui/section-card';

/**
 * AboutMeSection 컴포넌트 - Home 페이지의 About Me 섹션
 * showInHome 이 true 인 콘텐츠만 보여 주고, 전체 내용은 /about 에서 확인한다.
 *
 * Example usage:
 * <AboutMeSection />
 */
export default function AboutMeSection() {
  const homeSections = aboutMeData.sections.filter((section) => section.showInHome);

  return (
    <SectionCard id="about-me" title="About Me" description="">
      <Stack spacing={3} sx={{ mt: 1 }}>
        {homeSections.map(({ id, title, content }) => (
          <Box key={id}>
            <Box
              component="h3"
              sx={{ m: 0, mb: 1, fontSize: { xs: '1.125rem', md: '1.25rem' }, color: 'var(--color-primary-dark)' }}
            >
              {title}
            </Box>
            <Box component="p" sx={{ m: 0, lineHeight: 1.8, wordBreak: 'keep-all' }}>
              {content}
            </Box>
          </Box>
        ))}
        <Box>
          <Button component={RouterLink} to="/about" variant="contained">
            더 알아보기
          </Button>
        </Box>
      </Stack>
    </SectionCard>
  );
}
