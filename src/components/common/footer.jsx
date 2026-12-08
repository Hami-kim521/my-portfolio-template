import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

const THIS_YEAR = new Date().getFullYear();

/** 맨 위로 부드럽게 이동 (모션 줄이기 설정이면 즉시 이동) */
function scrollToTop() {
  const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: isReduced ? 'auto' : 'smooth' });
}

/**
 * Footer 컴포넌트 - 저작권 문구와 "맨 위로" 버튼
 *
 * Example usage:
 * <Footer />
 */
export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{ borderTop: '1px solid var(--color-border)', color: 'var(--color-text-muted)' }}
    >
      <Container
        maxWidth="md"
        sx={{
          px: { xs: 2, md: 3 },
          py: 2,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
          fontSize: '0.875rem',
        }}
      >
        <Box component="span">© {THIS_YEAR} 김하미</Box>
        <Button
          color="inherit"
          size="small"
          onClick={scrollToTop}
          startIcon={<KeyboardArrowUpIcon />}
          sx={{ textTransform: 'none', color: 'var(--color-text-primary)' }}
        >
          맨 위로
        </Button>
      </Container>
    </Box>
  );
}
