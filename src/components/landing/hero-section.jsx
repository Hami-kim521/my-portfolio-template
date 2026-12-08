import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

/**
 * 히어로에 들어가는 문구 - 소개 내용이 정해지면 여기만 고치면 된다.
 * (소개 문구는 초안이니 마음에 맞게 고치세요)
 */
const HERO_CONTENT = {
  eyebrow: 'PORTFOLIO',
  name: '김하미',
  tagline: '아이디어를 직접 만들고 배포하는 개발자',
  description: '3년간 웹을 가르친 경험으로, 디자인한 화면을 직접 코드로 구현해 결과물로 만듭니다.',
};

/** 포레스트 그린 배경 위 색 (라이트/다크 모드와 무관하게 고정) */
const INK = 'var(--color-ink)';
const CREAM = 'var(--color-cream)';

/** 연락처 섹션으로 부드럽게 이동 (모션 줄이기 설정이면 즉시 이동) */
function scrollToContact() {
  const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document
    .getElementById('contact')
    ?.scrollIntoView({ behavior: isReduced ? 'auto' : 'smooth' });
}

/**
 * HeroSection 컴포넌트 - Home 첫 화면
 * 이름 + 한 줄 정체성 + 버튼 2개로 "누구이고 무엇을 하는 사람인지"를 한 화면에 전달한다.
 *
 * Example usage:
 * <HeroSection />
 */
export default function HeroSection() {
  const { eyebrow, name, tagline, description } = HERO_CONTENT;

  return (
    <Box
      component="section"
      id="hero"
      aria-labelledby="hero-title"
      sx={{
        bgcolor: 'var(--color-forest)',
        borderRadius: 2,
        borderTop: '2px solid var(--color-primary)',
        position: 'relative',
        minHeight: { xs: 480, md: 'calc(100vh - 160px)' },
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        px: { xs: 3, md: 8 },
        py: { xs: 6, md: 10 },
        overflow: 'hidden',
        scrollMarginTop: { xs: 88, sm: 76 },
        // 처음 열릴 때 한 번만 올라오며 나타난다. (모션 줄이기 설정이면 생략)
        animation: 'rise-in 0.5s var(--ease-out) both',
        '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
      }}
    >
      {/* 빈 오른쪽 공간을 채우는 장식용 캐릭터 (넓은 화면에서만) */}
      <Box
        component="img"
        src={`${import.meta.env.BASE_URL}profile-character.svg`}
        alt=""
        aria-hidden
        decoding="async"
        sx={{
          display: { xs: 'none', md: 'block' },
          position: 'absolute',
          right: 48,
          bottom: 48,
          width: 180,
          height: 180,
          borderRadius: '50%',
          border: `4px solid ${CREAM}`,
        }}
      />

      <Box
        component="p"
        sx={{
          m: 0,
          mb: 2,
          fontSize: 14,
          fontWeight: 700,
          letterSpacing: '0.2em',
          color: 'var(--color-green-light)',
        }}
      >
        {eyebrow}
      </Box>

      {/* 이름은 화면 폭에 맞춰 크게 (모바일 3.5rem ~ 데스크톱 9rem) */}
      <Box
        component="h1"
        id="hero-title"
        sx={{
          m: 0,
          fontSize: 'clamp(3.5rem, 12vw, 9rem)',
          fontWeight: 800,
          lineHeight: 1,
          letterSpacing: '-0.03em',
          color: CREAM,
          wordBreak: 'keep-all',
        }}
      >
        {name}
      </Box>

      <Box
        component="p"
        sx={{
          m: 0,
          mt: 3,
          fontSize: { xs: '1.375rem', md: '2rem' },
          fontWeight: 700,
          lineHeight: 1.35,
          color: CREAM,
          wordBreak: 'keep-all',
        }}
      >
        {tagline}
      </Box>

      <Box
        component="p"
        sx={{
          m: 0,
          mt: 2,
          maxWidth: 560,
          fontSize: { xs: '1rem', md: '1.125rem' },
          lineHeight: 1.7,
          color: CREAM,
          wordBreak: 'keep-all',
        }}
      >
        {description}
      </Box>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 5 }}>
        <Button
          component={RouterLink}
          to="/projects"
          variant="contained"
          size="large"
          sx={{
            bgcolor: CREAM,
            color: INK,
            fontWeight: 700,
            px: 4,
            boxShadow: 'none',
            '&:hover': { bgcolor: '#FFFFFF', boxShadow: 'none' },
          }}
        >
          프로젝트 보기
        </Button>
        <Button
          variant="outlined"
          size="large"
          onClick={scrollToContact}
          sx={{
            color: CREAM,
            borderColor: CREAM,
            borderWidth: 2,
            fontWeight: 700,
            px: 4,
            '&:hover': { borderWidth: 2, borderColor: CREAM, bgcolor: 'rgba(243,237,222,0.12)' },
          }}
        >
          연락하기
        </Button>
      </Stack>
    </Box>
  );
}
