import { Link as RouterLink } from 'react-router-dom';

import LineReveal from '../ui/line-reveal';

const BASE = import.meta.env.BASE_URL;

/** 화살표 아이콘 (레퍼런스 라임 버튼의 꺾인 화살표) */
function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 8h9a5 5 0 0 1 0 10H8" />
      <path d="m9 4-4 4 4 4" transform="rotate(0)" />
    </svg>
  );
}

const COLUMNS = [
  {
    id: 'design',
    side: 'is-left',
    lead: 'From',
    title: 'Design',
    scribble: 'Figma',
    description: 'Figma · Photoshop · Illustrator 로 시안을 만들고 화면의 흐름을 설계합니다.',
    to: '/skills',
    label: 'Skills 보기',
  },
  {
    id: 'code',
    side: 'is-right',
    lead: 'To',
    title: 'Code',
    scribble: 'React',
    description: 'HTML · CSS · JavaScript · React 로 그 시안을 직접 구현하고 배포합니다.',
    to: '/projects',
    label: 'Projects 보기',
  },
];

/**
 * DuoSection 컴포넌트 - "FROM DESIGN TO CODE" (레퍼런스의 ON TRACK / OFF TRACK 섹션)
 * 두 개의 큰 제목 사이에서 호버하면 라임색 손글씨 단어가 튀어나오고, 양옆에서 인물이 살짝 보인다.
 *
 * Example usage:
 * <DuoSection />
 */
export default function DuoSection() {
  return (
    <section id="design-code" className="hm-duo" data-theme="light" aria-label="디자인에서 코드까지">
      <div className="hm-duo__crop is-left" aria-hidden="true">
        <img src={`${BASE}profile-cutout.webp`} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="hm-duo__crop is-right" aria-hidden="true">
        <img src={`${BASE}profile-cutout.webp`} alt="" loading="lazy" decoding="async" />
      </div>

      <div className="hm-duo__inner">
        {COLUMNS.map(({ id, side, lead, title, scribble, description, to, label }) => (
          <div key={id} className={`hm-duo__col ${side}`}>
            <h2 className="hm-title">
              <span className="hm-title__serif">{lead}</span>
              <span className="hm-title__bold">{title}</span>
            </h2>
            <span className="hm-duo__scribble" aria-hidden="true">
              {scribble}
            </span>
            <p className="hm-duo__text">
              <LineReveal>{description}</LineReveal>
            </p>
            <RouterLink className="hm-square-button" to={to} aria-label={label}>
              <ArrowIcon />
            </RouterLink>
          </div>
        ))}
      </div>
    </section>
  );
}
