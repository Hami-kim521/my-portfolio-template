import Box from '@mui/material/Box';

/**
 * SliderPagination 컴포넌트 - 현재 페이지의 점이 길어지는 페이지네이션
 *
 * Props:
 * @param {number} count - 전체 페이지 수 [Required]
 * @param {number} active - 현재 페이지 (0부터) [Required]
 * @param {function} onSelect - 점을 눌렀을 때 페이지 번호를 전달 [Required]
 *
 * Example usage:
 * <SliderPagination count={3} active={0} onSelect={goToPage} />
 */
export default function SliderPagination({ count, active, onSelect }) {
  return (
    <Box
      component="nav"
      aria-label="프로젝트 페이지"
      sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}
    >
      {Array.from({ length: count }, (_, page) => {
        const isActive = page === active;
        return (
          // 보이는 점은 작지만 누르는 영역은 넉넉하게 확보
          <Box
            key={page}
            component="button"
            type="button"
            aria-label={`${page + 1}번째 페이지`}
            aria-current={isActive ? 'true' : undefined}
            onClick={() => onSelect(page)}
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minWidth: 24,
              height: 32,
              px: 0.5,
              border: 0,
              bgcolor: 'transparent',
              cursor: 'pointer',
              '&:hover span': { bgcolor: 'var(--color-primary-light)' },
              '&:active span': { transform: 'scale(0.85)' },
            }}
          >
            <Box
              component="span"
              sx={{
                width: isActive ? 28 : 8,
                height: 8,
                borderRadius: 4,
                bgcolor: isActive ? 'var(--color-primary)' : 'var(--color-border)',
                transition: 'width 0.3s, background-color 0.3s, transform 0.12s',
                '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
              }}
            />
          </Box>
        );
      })}
    </Box>
  );
}
