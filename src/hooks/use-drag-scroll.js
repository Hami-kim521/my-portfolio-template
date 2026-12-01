import { useEffect, useRef, useState } from 'react';

/** 이 거리(px)를 넘게 움직이면 클릭이 아니라 드래그로 판단 */
const DRAG_THRESHOLD = 6;
/** scrollend 를 지원하지 않는 브라우저에서 스크롤 맞춤을 되살리는 시간(ms) */
const SNAP_RESTORE_DELAY = 600;

/**
 * 마우스로 끌어서 가로 스크롤하는 커스텀 훅
 * 터치 스와이프는 브라우저 기본 동작을 그대로 사용한다.
 *
 * @param {{ current: HTMLElement|null }} trackRef - 스크롤 영역
 * @returns {{ isDragging: boolean, dragHandlers: object }}
 */
export default function useDragScroll(trackRef) {
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef(null);
  const hasDraggedRef = useRef(false);
  const cleanupRef = useRef(() => {});

  useEffect(() => () => cleanupRef.current(), []);

  /** 끌었던 방향의 다음 카드 위치에 맞춘 뒤 scroll-snap 을 되살린다. */
  const settle = (track, direction) => {
    const [first, second] = track.children;
    const step = second ? second.offsetLeft - first.offsetLeft : track.clientWidth;
    const position = track.scrollLeft / step;
    const index = direction > 0 ? Math.ceil(position) : Math.floor(position);
    const max = track.scrollWidth - track.clientWidth;
    const target = Math.max(0, Math.min(index * step, max));

    const restore = () => {
      cleanupRef.current();
      track.style.scrollSnapType = '';
    };
    const timer = setTimeout(restore, SNAP_RESTORE_DELAY);
    cleanupRef.current = () => {
      clearTimeout(timer);
      track.removeEventListener('scrollend', restore);
      cleanupRef.current = () => {};
    };
    track.addEventListener('scrollend', restore);
    track.scrollTo({ left: target, behavior: 'smooth' });
  };

  const endDrag = () => {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag?.isActive) return;
    setIsDragging(false);
    const track = trackRef.current;
    settle(track, track.scrollLeft - drag.startScroll);
  };

  const dragHandlers = {
    onPointerDown: (event) => {
      hasDraggedRef.current = false;
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      const track = trackRef.current;
      if (track.scrollWidth <= track.clientWidth) return;
      cleanupRef.current();
      dragRef.current = { startX: event.clientX, startScroll: track.scrollLeft, isActive: false };
    },
    onPointerMove: (event) => {
      const drag = dragRef.current;
      if (!drag) return;
      // 영역 밖에서 버튼을 놓은 경우
      if (!(event.buttons & 1)) {
        endDrag();
        return;
      }
      const track = trackRef.current;
      const distance = event.clientX - drag.startX;
      if (!drag.isActive) {
        if (Math.abs(distance) < DRAG_THRESHOLD) return;
        drag.isActive = true;
        hasDraggedRef.current = true;
        track.setPointerCapture(event.pointerId);
        // 끄는 동안에는 맞춤 기능을 꺼야 부드럽게 따라온다.
        track.style.scrollSnapType = 'none';
        setIsDragging(true);
      }
      track.scrollLeft = drag.startScroll - distance;
    },
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
    // 드래그를 끝낼 때 카드의 버튼이 눌리지 않도록 막는다.
    onClickCapture: (event) => {
      if (!hasDraggedRef.current) return;
      hasDraggedRef.current = false;
      event.preventDefault();
      event.stopPropagation();
    },
    // 링크나 이미지의 기본 끌기 동작 방지
    onDragStart: (event) => event.preventDefault(),
  };

  return { isDragging, dragHandlers };
}
