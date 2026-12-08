import { useState } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

import BasicInfoCard from '../components/about/basic-info-card';
import { aboutMeData as initialData } from '../data/about-me-data';

/**
 * AboutPage - About Me
 * 상단에 기본 정보 카드, 아래에 콘텐츠 섹션 아코디언을 보여 준다.
 */
export default function AboutPage() {
  const [aboutMe] = useState(initialData);
  // 첫 번째 섹션만 펼친 상태로 시작
  const [expandedId, setExpandedId] = useState(aboutMe.sections[0]?.id ?? false);

  const handleChange = (id) => (_event, isExpanded) => {
    setExpandedId(isExpanded ? id : false);
  };

  return (
    <Stack spacing={{ xs: 2, md: 3 }}>
      <BasicInfoCard info={aboutMe.basicInfo} />

      <Box>
        {aboutMe.sections.map(({ id, title, content }) => (
          <Accordion
            key={id}
            expanded={expandedId === id}
            onChange={handleChange(id)}
            disableGutters
            variant="outlined"
            sx={{
              bgcolor: 'var(--color-bg-primary)',
              color: 'var(--color-text-primary)',
              borderColor: 'var(--color-border)',
              '&:not(:last-child)': { borderBottom: 0 },
              '&:first-of-type': { borderTopLeftRadius: 8, borderTopRightRadius: 8 },
              '&:last-of-type': { borderBottomLeftRadius: 8, borderBottomRightRadius: 8 },
              '&::before': { display: 'none' },
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: 'var(--color-text-primary)' }} />}
              aria-controls={`${id}-content`}
              id={`${id}-header`}
              sx={{ px: { xs: 2, md: 3 }, py: 0.5 }}
            >
              <Box component="h2" sx={{ m: 0, fontSize: { xs: '1.125rem', md: '1.25rem' } }}>
                {title}
              </Box>
            </AccordionSummary>
            <AccordionDetails sx={{ px: { xs: 2, md: 3 }, pb: 3 }}>
              <Box
                component="p"
                sx={{ m: 0, lineHeight: 1.8, fontSize: { xs: '1rem', md: '1.0625rem' }, wordBreak: 'keep-all' }}
              >
                {content}
              </Box>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Stack>
  );
}
