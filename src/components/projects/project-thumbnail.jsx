import { useState } from 'react';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';

import getThumbnailSrc from '../../utils/thumbnail';

/**
 * ProjectThumbnail 컴포넌트 - 4:3 비율의 실시간 스크린샷 (로딩 / 실패 상태 포함)
 *
 * Props:
 * @param {string} url - DB 의 thumbnail_url [Required]
 * @param {string} title - 프로젝트 이름 (대체 텍스트) [Required]
 * @param {number} width - 요청할 이미지 가로 픽셀 [Optional, 기본값: 600]
 * @param {boolean} isEager - 지연 로딩 해제 [Optional, 기본값: false]
 *
 * Example usage:
 * <ProjectThumbnail url={project.thumbnail_url} title={project.title} />
 */
export default function ProjectThumbnail({ url, title, width = 600, isEager = false }) {
  const [status, setStatus] = useState('loading');

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        aspectRatio: '4 / 3',
        overflow: 'hidden',
        bgcolor: 'var(--color-bg-secondary)',
      }}
    >
      {status === 'loading' && (
        <Skeleton
          variant="rectangular"
          animation="wave"
          aria-label="썸네일 불러오는 중"
          sx={{ position: 'absolute', inset: 0, height: '100%' }}
        />
      )}
      {status === 'error' ? (
        <Box
          sx={{
            display: 'flex',
            height: '100%',
            alignItems: 'center',
            justifyContent: 'center',
            p: 1,
            textAlign: 'center',
            fontSize: 12,
          }}
        >
          미리보기를 불러올 수 없어요
        </Box>
      ) : (
        <Box
          component="img"
          src={getThumbnailSrc(url, width)}
          alt={`${title} 화면 미리보기`}
          width={width}
          height={(width * 3) / 4}
          loading={isEager ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'top',
            opacity: status === 'loaded' ? 1 : 0,
            transition: 'opacity 0.3s',
          }}
        />
      )}
    </Box>
  );
}
