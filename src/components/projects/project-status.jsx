import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';

/**
 * ProjectStatus 컴포넌트 - 로딩 / 오류 / 빈 상태 안내
 *
 * Props:
 * @param {boolean} isLoading - 로딩 중 여부 [Optional]
 * @param {string} message - 안내 문구 [Optional]
 * @param {function} onRetry - 다시 시도 버튼 동작 [Optional]
 *
 * Example usage:
 * <ProjectStatus isLoading />
 */
export default function ProjectStatus({ isLoading = false, message, onRetry }) {
  return (
    <Box role="status" sx={{ width: '100%', py: 8, textAlign: 'center' }}>
      {isLoading ? (
        <CircularProgress aria-label="불러오는 중" />
      ) : (
        <>
          <Box component="p" sx={{ mt: 0 }}>{message}</Box>
          {onRetry && (
            <Button variant="contained" onClick={onRetry}>
              다시 시도
            </Button>
          )}
        </>
      )}
    </Box>
  );
}
