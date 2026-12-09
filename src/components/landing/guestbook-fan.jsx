import { useRef, useState } from 'react';

import { formatDate } from '../../utils/format-date';
import { getNoteStyle } from '../../utils/note-style';

const MAX_CARDS = 9;
const VISIBLE_RANGE = 3;

/** 카드가 가운데(active)에서 얼마나 떨어져 있는지로 부채꼴 위치를 계산한다. */
function getCardStyle(offset) {
  const distance = Math.abs(offset);
  const isHidden = distance > VISIBLE_RANGE;
  return {
    transform: `translateX(${offset * 124}px) translateY(${offset * offset * 14}px) rotate(${offset * 7}deg)`,
    zIndex: 20 - distance,
    opacity: isHidden ? 0 : 1,
    pointerEvents: isHidden ? 'none' : 'auto',
  };
}

/**
 * GuestbookFan 컴포넌트 - 방명록 메모를 부채꼴로 펼쳐 보여 준다. (레퍼런스의 Socials 카드 캐러셀)
 * 옆 카드를 누르거나, 좌우 버튼/방향키/스와이프로 가운데 카드를 바꾼다.
 *
 * Props:
 * @param {Array} entries - 방명록 목록 [Required]
 *
 * Example usage:
 * <GuestbookFan entries={entries} />
 */
export default function GuestbookFan({ entries }) {
  const cards = entries.slice(0, MAX_CARDS);
  const [rawActive, setActive] = useState(0);
  const pointerStart = useRef(null);
  const active = Math.min(rawActive, Math.max(0, cards.length - 1));

  const move = (step) => setActive(Math.max(0, Math.min(cards.length - 1, active + step)));

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') move(1);
    if (event.key === 'ArrowLeft') move(-1);
  };
  const handlePointerDown = (event) => {
    pointerStart.current = event.clientX;
  };
  const handlePointerUp = (event) => {
    if (pointerStart.current === null) return;
    const delta = event.clientX - pointerStart.current;
    pointerStart.current = null;
    if (Math.abs(delta) > 50) move(delta < 0 ? 1 : -1);
  };

  if (cards.length === 0) {
    return (
      <div className="hm-fan is-empty">
        <div className="hm-fan__card" style={getCardStyle(0)}>
          <span className="hm-fan__emoji" aria-hidden="true">✍️</span>
          <p className="hm-fan__message">아직 붙은 메모지가 없어요. 첫 번째 주인공이 되어주세요!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="hm-fan" role="group" aria-label="방명록 메모 캐러셀" tabIndex={0} onKeyDown={handleKeyDown}>
      <div className="hm-fan__stage" onPointerDown={handlePointerDown} onPointerUp={handlePointerUp}>
        {cards.map((entry, index) => {
          const offset = index - active;
          const note = getNoteStyle(entry.id);
          return (
            <article
              key={entry.id}
              className={`hm-fan__card${offset === 0 ? ' is-active' : ''}`}
              style={{ ...getCardStyle(offset), backgroundColor: note.color }}
              onClick={() => offset !== 0 && setActive(index)}
              aria-hidden={Math.abs(offset) > VISIBLE_RANGE}
            >
              <span className="hm-fan__emoji" aria-hidden="true">{entry.emoji}</span>
              {entry.photo_url && (
                <img className="hm-fan__photo" src={entry.photo_url} alt={`${entry.masked_name}님이 남긴 사진`} loading="lazy" />
              )}
              <p className="hm-fan__message">{entry.message}</p>
              <footer className="hm-fan__meta">
                <strong>{entry.masked_name}</strong>
                {entry.organization && <span>{entry.organization}</span>}
                <time dateTime={entry.created_at}>{formatDate(entry.created_at)}</time>
              </footer>
            </article>
          );
        })}
      </div>

      <div className="hm-fan__controls">
        <button type="button" className="hm-fan__arrow" onClick={() => move(-1)} disabled={active === 0} aria-label="이전 메모">
          ←
        </button>
        <span className="hm-fan__count" aria-live="polite">
          {active + 1} / {cards.length}
        </span>
        <button type="button" className="hm-fan__arrow" onClick={() => move(1)} disabled={active === cards.length - 1} aria-label="다음 메모">
          →
        </button>
      </div>
    </div>
  );
}
