import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';

/**
 * Contribution 컴포넌트 - 기여도 막대 (값이 없으면 표시하지 않음)
 *
 * Props:
 * @param {number|null} value - 기여도 0~100 [Optional]
 *
 * Example usage:
 * <Contribution value={100} />
 */
export default function Contribution({ value }) {
  if (value === null || value === undefined) return null;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, mb: 0.5 }}>
        <span>기여도</span>
        <strong>{value}%</strong>
      </Box>
      <LinearProgress
        variant="determinate"
        value={value}
        aria-label="기여도"
        sx={{ height: 4, borderRadius: 2 }}
      />
    </Box>
  );
}
