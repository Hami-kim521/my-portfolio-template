import { memo, useCallback, useState } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

/**
 * StoryTabs 컴포넌트 - 개발 스토리 / 개발 철학 / 개인적인 이야기를 탭 하나로 통합한 카드
 * 빈 줄(\n\n)로 나눈 문단은 좁은 간격의 문단으로 보여 준다.
 *
 * Props:
 * @param {object[]} sections - { id, title, content } 배열 [Required]
 *
 * Example usage:
 * <StoryTabs sections={aboutMeData.sections} />
 */
function StoryTabs({ sections }) {
  const [selectedId, setSelectedId] = useState(sections[0]?.id ?? false);
  // 데이터가 바뀌어 선택한 탭이 사라졌다면 첫 탭으로 돌아가, 내용이 빈 화면이 되지 않게 한다.
  const active = sections.find((section) => section.id === selectedId) ?? sections[0];
  const activeId = active?.id ?? false;
  const handleChange = useCallback((_event, id) => setSelectedId(id), []);

  return (
    <Card
      component="section"
      id="about-story"
      variant="outlined"
      sx={{
        bgcolor: 'var(--color-bg-primary)',
        borderColor: 'var(--color-border)',
        borderTop: '2px solid var(--color-primary)',
        borderRadius: 2,
      }}
    >
      <Tabs
        value={activeId}
        onChange={handleChange}
        variant="scrollable"
        scrollButtons="auto"
        allowScrollButtonsMobile
        aria-label="이야기 메뉴"
        slotProps={{ indicator: { sx: { bgcolor: 'var(--color-primary)', height: 3 } } }}
        sx={{
          borderBottom: '1px solid var(--color-border)',
          px: { xs: 0, md: 2 },
          // 내용이 가운데 정렬이므로 탭도 가운데에 둔다. (넘칠 때는 좌우 스크롤)
          '& .MuiTabs-flexContainer': { justifyContent: 'center' },
        }}
      >
        {sections.map(({ id, title }) => (
          <Tab
            key={id}
            value={id}
            label={title}
            id={`story-tab-${id}`}
            aria-controls={`story-panel-${id}`}
            sx={{
              color: 'var(--color-text-primary)',
              fontWeight: 600,
              minWidth: 0,
              px: { xs: 1, sm: 2 },
              fontSize: { xs: '0.875rem', md: '1rem' },
              '&.Mui-selected': { color: 'var(--color-text-secondary)' },
            }}
          />
        ))}
      </Tabs>

      {active && (
        <CardContent
          key={active.id}
          role="tabpanel"
          id={`story-panel-${active.id}`}
          aria-labelledby={`story-tab-${active.id}`}
          sx={{
            p: { xs: 3, md: 5 },
            textAlign: 'center',
            fontSize: { xs: '1rem', md: '1.1rem' },
            lineHeight: 1.6,
            // 한 문단 안의 줄바꿈(\n)은 살리고, 단어 중간에서 끊기지 않게 한다.
            whiteSpace: 'pre-line',
            wordBreak: 'keep-all',
            overflowWrap: 'break-word',
            // 탭을 바꾸면 내용이 짧게 나타난다. (모션 줄이기 설정이면 생략)
            animation: 'fade-in 0.2s var(--ease-out)',
            '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
          }}
        >
          {active.content.split('\n\n').map((paragraph, index) => (
            // 같은 문장이 두 번 나와도 key 가 겹치지 않도록 순서를 함께 쓴다.
            <Box key={`${index}-${paragraph}`} component="p" sx={{ m: 0, mt: index === 0 ? 0 : 1.5 }}>
              {paragraph}
            </Box>
          ))}
        </CardContent>
      )}
    </Card>
  );
}

export default memo(StoryTabs);
