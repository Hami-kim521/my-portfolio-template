import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';

/**
 * SectionCard 컴포넌트 - 섹션 공통 카드 (상단 2px 포인트 라인 + 제목 + 본문)
 *
 * Props:
 * @param {string} id - 섹션 id [Optional]
 * @param {string} title - 섹션 제목 [Required]
 * @param {string} description - 섹션 설명 텍스트 [Required]
 * @param {boolean} isHighlight - 포레스트 그린 배경 강조 여부 [Optional, 기본값: false]
 * @param {boolean} isAlt - 보조 배경색 사용 여부 [Optional, 기본값: false]
 * @param {React.ReactNode} children - 설명 아래에 넣을 추가 내용 [Optional]
 *
 * Example usage:
 * <SectionCard title="Hero" description="설명" isHighlight />
 */
export default function SectionCard({
  id,
  title,
  description,
  isHighlight = false,
  isAlt = false,
  children,
}) {
  let bgcolor = 'var(--color-bg-primary)';
  if (isAlt) bgcolor = 'var(--color-bg-secondary)';
  if (isHighlight) bgcolor = 'var(--color-forest)';

  return (
    <Card
      component="section"
      id={id}
      variant="outlined"
      sx={{
        width: '100%',
        bgcolor,
        borderColor: 'var(--color-border)',
        borderTop: '2px solid var(--color-primary)',
        borderRadius: 2,
        // 메뉴에서 스크롤할 때 상단 고정 헤더에 가리지 않도록 여백 확보 (모바일은 헤더가 두 줄)
        scrollMarginTop: { xs: 120, sm: 76 },
      }}
    >
      <CardContent
        sx={{
          textAlign: 'center',
          py: { xs: isHighlight ? 6 : 4, md: isHighlight ? 10 : 6 },
          px: { xs: 2, md: 4 },
        }}
      >
        <Box
          component="h2"
          sx={{
            m: 0,
            mb: 2,
            fontSize: { xs: '1.5rem', md: isHighlight ? '2.5rem' : '2rem' },
            lineHeight: 1.3,
            color: isHighlight ? 'var(--color-cream)' : 'var(--color-text-secondary)',
          }}
        >
          {title}
        </Box>
        {/* 빈 줄(\n\n)로 문단을 나눠, 문단 사이는 좁은 간격으로 보여 준다. */}
        <Box
          sx={{
            fontSize: { xs: '1rem', md: '1.1rem' },
            lineHeight: 1.6,
            // 한 문단 안의 줄바꿈(\n)은 살리고, 단어 중간에서 끊기지 않게 한다.
            whiteSpace: 'pre-line',
            wordBreak: 'keep-all',
            overflowWrap: 'break-word',
            color: isHighlight ? 'var(--color-cream)' : 'var(--color-text-primary)',
          }}
        >
          {description.split('\n\n').map((paragraph, index) => (
            <Box key={paragraph} component="p" sx={{ m: 0, mt: index === 0 ? 0 : 1.5 }}>
              {paragraph}
            </Box>
          ))}
        </Box>
        {children}
      </CardContent>
    </Card>
  );
}
