import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Stack from '@mui/material/Stack';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

import { loadProjectDetailPage } from '../../pages/lazy-pages';

/** 좁은 카드에도 들어가는 크기 + 눌렀을 때 살짝 줄어드는 버튼 애니메이션 */
const BUTTON_SX = {
  minWidth: 0,
  px: 0.5,
  fontSize: 12,
  whiteSpace: 'nowrap',
  textTransform: 'none',
  transition: 'transform 0.12s, background-color 0.2s',
  '&:active': { transform: 'scale(0.94)' },
  '& .MuiButton-startIcon': { mr: 0.5 },
};

const spinner = <CircularProgress size={14} color="inherit" aria-label="로딩 중" />;

/**
 * ProjectActions 컴포넌트 - Live Demo / View Details 버튼
 *
 * Props:
 * @param {object} project - 프로젝트 데이터 [Required]
 * @param {boolean} showDetails - View Details 버튼 표시 [Optional, 기본값: true]
 *
 * Example usage:
 * <ProjectActions project={project} />
 */
export default function ProjectActions({ project, showDetails = true }) {
  const navigate = useNavigate();
  const [isOpeningDemo, setIsOpeningDemo] = useState(false);
  const [isOpeningDetail, setIsOpeningDetail] = useState(false);
  const timerRef = useRef(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      clearTimeout(timerRef.current);
    };
  }, []);

  /** 새 탭이 열리는 동안 로딩 표시를 보여준다. (링크 기본 동작은 유지) */
  const handleDemoClick = () => {
    setIsOpeningDemo(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setIsOpeningDemo(false), 1200);
  };

  /** 상세 페이지 코드를 받는 동안 로딩 표시를 보여준 뒤 이동한다. */
  const handleDetailClick = async () => {
    setIsOpeningDetail(true);
    // 받기에 실패해도 이동해서 오류 화면이 안내하도록 한다.
    await loadProjectDetailPage().catch(() => {});
    if (isMountedRef.current) navigate(`/projects/${project.id}`);
  };

  return (
    <Stack spacing={0.75}>
      <Button
        variant="contained"
        size="small"
        href={project.detail_url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleDemoClick}
        startIcon={isOpeningDemo ? spinner : <OpenInNewIcon />}
        aria-label={`${project.title} Live Demo (새 탭)`}
        sx={BUTTON_SX}
      >
        Live Demo
      </Button>
      {showDetails && (
        <Button
          variant="outlined"
          size="small"
          color="inherit"
          onClick={handleDetailClick}
          disabled={isOpeningDetail}
          startIcon={isOpeningDetail ? spinner : <ArticleOutlinedIcon />}
          aria-label={`${project.title} View Details`}
          sx={{ ...BUTTON_SX, borderColor: 'var(--color-border)' }}
        >
          View Details
        </Button>
      )}
    </Stack>
  );
}
