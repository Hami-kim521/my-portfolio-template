import { useCallback, useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';

import useDragScroll from '../../hooks/use-drag-scroll';
import ProjectCard from './project-card';
import SliderPagination from './slider-pagination';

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

const SLIDE_SX = {
  display: 'flex',
  flexShrink: 0,
  minWidth: 0,
  scrollSnapAlign: 'start',
  width: slideWidth(MOBILE_COUNT),
  ...Object.fromEntries(
    VISIBLE_COUNTS.map(([minWidth, count]) => [
      `@media (min-width: ${minWidth}px)`,
      { width: slideWidth(count) },
    ]),
  ),
};

/**
 * 각 페이지가 시작하는 스크롤 위치 목록을 계산한다.
 * @param {HTMLElement} track - 스크롤 영역
 * @returns {number[]} 페이지별 scrollLeft
 */
function getPageOffsets(track) {
  const max = track.scrollWidth - track.clientWidth;
  const [first, second] = track.children;
  if (max <= 1 || !second) return [0];
  const step = second.offsetLeft - first.offsetLeft;
  const style = getComputedStyle(track);
  const inner = track.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
  const perPage = Math.max(1, Math.round((inner + GAP) / step));
  const count = Math.ceil(track.children.length / perPage);
  return Array.from({ length: count }, (_, page) => Math.min(page * perPage * step, max));
}

/**
 * ProjectSlider 컴포넌트 - 가로 슬라이드 목록 (스와이프 / 마우스 드래그 / 점 페이지네이션)
 * 스와이프는 브라우저 기본 스크롤(scroll-snap)을 사용해 가볍게 동작한다.
 *
 * Props:
 * @param {Array} projects - 프로젝트 목록 [Required]
 *
 * Example usage:
 * <ProjectSlider projects={projects} />
 */
export default function ProjectSlider({ projects }) {
  const trackRef = useRef(null);
  const [pages, setPages] = useState({ count: 1, active: 0 });
  const { isDragging, dragHandlers } = useDragScroll(trackRef);

  const updatePages = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const offsets = getPageOffsets(track);
    const distances = offsets.map((offset) => Math.abs(offset - track.scrollLeft));
    const active = distances.indexOf(Math.min(...distances));
    // 값이 같으면 이전 객체를 돌려줘 스크롤 중 불필요한 렌더링을 막는다.
    setPages((prev) =>
      prev.count === offsets.length && prev.active === active
        ? prev
        : { count: offsets.length, active },
    );
  }, []);

  useEffect(() => {
    const observer = new ResizeObserver(updatePages);
    observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, [projects.length, updatePages]);

  const goToPage = (page) => {
    const track = trackRef.current;
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({
      left: getPageOffsets(track)[page],
      behavior: isReduced ? 'auto' : 'smooth',
    });
  };

  const hasPages = pages.count > 1;
  let cursor = 'auto';
  if (hasPages) cursor = isDragging ? 'grabbing' : 'grab';

  return (
    <Box role="region" aria-roledescription="carousel" aria-label="프로젝트 슬라이드">
      <Box
        ref={trackRef}
        component="ul"
        tabIndex={0}
        onScroll={updatePages}
        {...dragHandlers}
        sx={{
          // 카드의 offsetLeft 기준
          position: 'relative',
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
          cursor,
          // 마우스로 끌 때 글자가 선택되지 않도록 함
          userSelect: hasPages ? 'none' : 'auto',
        }}
      >
        {projects.map((project) => (
          <Box component="li" key={project.id} sx={SLIDE_SX}>
            <ProjectCard project={project} />
          </Box>
        ))}
      </Box>

      {hasPages && (
        <SliderPagination count={pages.count} active={pages.active} onSelect={goToPage} />
      )}
    </Box>
  );
}
