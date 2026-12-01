import { useCallback, useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

import ProjectCard from './project-card';

const GAP = 12;

/**
 * 화면 너비(min-width)별 한 번에 보이는 카드 수
 * 모바일 2~3 / 태블릿 3~4 / 데스크톱 5~6
 */
const VISIBLE_COUNTS = [
  [480, 3],
  [900, 4],
  [1200, 5],
  [1536, 6],
];
const MOBILE_COUNT = 2;

const slideWidth = (count) => `calc((100% - ${GAP * (count - 1)}px) / ${count})`;

/** 좁은 영역(홈 섹션)에서는 maxVisible 로 카드 수를 제한한다. */
const getSlideSx = (maxVisible) => ({
  display: 'flex',
  flexShrink: 0,
  minWidth: 0,
  scrollSnapAlign: 'start',
  width: slideWidth(MOBILE_COUNT),
  ...Object.fromEntries(
    VISIBLE_COUNTS.map(([minWidth, count]) => [
      `@media (min-width: ${minWidth}px)`,
      { width: slideWidth(Math.min(count, maxVisible)) },
    ]),
  ),
});

/**
 * ProjectSlider 컴포넌트 - 가로 슬라이드 목록
 * 스와이프는 브라우저 기본 스크롤(scroll-snap)을 사용해 가볍게 동작한다.
 *
 * Props:
 * @param {Array} projects - 프로젝트 목록 [Required]
 * @param {number} maxVisible - 한 번에 보이는 최대 카드 수 [Optional, 기본값: 6]
 * @param {number} eagerCount - 썸네일을 즉시 로딩할 카드 수 [Optional, 기본값: 2]
 *
 * Example usage:
 * <ProjectSlider projects={projects} />
 */
export default function ProjectSlider({ projects, maxVisible = 6, eagerCount = MOBILE_COUNT }) {
  const slideSx = getSlideSx(maxVisible);
  const trackRef = useRef(null);
  const [edges, setEdges] = useState({ canPrev: false, canNext: false });

  const updateEdges = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const canPrev = track.scrollLeft > 1;
    const canNext = track.scrollLeft + track.clientWidth < track.scrollWidth - 1;
    // 값이 같으면 이전 객체를 돌려줘 스크롤 중 불필요한 렌더링을 막는다.
    setEdges((prev) =>
      prev.canPrev === canPrev && prev.canNext === canNext ? prev : { canPrev, canNext },
    );
  }, []);

  useEffect(() => {
    const observer = new ResizeObserver(updateEdges);
    observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, [projects.length, updateEdges]);

  /** 보이는 화면만큼 이동 */
  const move = (direction) => {
    const track = trackRef.current;
    track.scrollBy({ left: direction * track.clientWidth, behavior: 'smooth' });
  };

  const hasOverflow = edges.canPrev || edges.canNext;

  return (
    <Box role="region" aria-roledescription="carousel" aria-label="프로젝트 슬라이드">
      <Box
        ref={trackRef}
        component="ul"
        tabIndex={0}
        onScroll={updateEdges}
        sx={{
          display: 'flex',
          // 카드가 화면보다 적으면 가운데 정렬
          justifyContent: 'safe center',
          gap: `${GAP}px`,
          m: 0,
          // 확대된 카드가 잘리지 않도록 여백 확보
          px: 1,
          py: 2,
          listStyle: 'none',
          overflowX: 'auto',
          overscrollBehaviorX: 'contain',
          scrollSnapType: 'x mandatory',
          scrollPaddingInline: '8px',
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
        }}
      >
        {projects.map((project, index) => (
          <Box component="li" key={project.id} sx={slideSx}>
            <ProjectCard project={project} isEager={index < eagerCount} />
          </Box>
        ))}
      </Box>

      {hasOverflow && (
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
          <IconButton aria-label="이전 프로젝트" onClick={() => move(-1)} disabled={!edges.canPrev}>
            <ChevronLeftIcon />
          </IconButton>
          <IconButton aria-label="다음 프로젝트" onClick={() => move(1)} disabled={!edges.canNext}>
            <ChevronRightIcon />
          </IconButton>
        </Box>
      )}
    </Box>
  );
}
