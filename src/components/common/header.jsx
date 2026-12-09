import { useEffect, useState } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';

import useActiveSection from '../../hooks/use-active-section';
import { setScrollLocked } from '../../lib/smooth-scroll';
import { HOME_PATHS } from '../../utils/home-paths';

/** 메뉴 항목: 섹션 id 목록은 스크롤 위치에 맞춰 현재 메뉴를 표시하는 데 쓴다. */
const MENU = [
  { label: 'Home', to: '/', sections: ['hero', 'message', 'statement'] },
  { label: 'About', to: '/about', sections: ['about-me', 'design-code'] },
  { label: 'Skills', to: '/skills', sections: ['skill-tree'] },
  { label: 'Projects', to: '/projects', sections: ['projects'] },
  { label: 'Contact', to: '/contact', sections: ['contact'] },
];
const SECTION_IDS = MENU.flatMap((item) => item.sections);

/** 헤더 한가운데 작은 로고 마크 (HK 모노그램) */
function LogoMark() {
  return (
    <svg viewBox="0 0 36 36" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 6v24M7 18h10M17 6v24" />
      <path d="M31 6 22 18l9 12" />
    </svg>
  );
}

/**
 * 화면 위쪽(y=40) 아래에 있는 섹션의 data-theme 값을 찾아 돌려준다.
 * 어두운 섹션 위에서는 헤더 글자색을 밝게 바꾸기 위해 쓴다.
 */
function readThemeUnderHeader() {
  const elements = document.elementsFromPoint(window.innerWidth / 2, 40);
  const themed = elements.find((element) => element.dataset?.theme);
  return themed?.dataset.theme ?? 'light';
}

/**
 * Header 컴포넌트 - 화면 위에 떠 있는 로고 / Contact 버튼 / 메뉴 버튼 + 전체 화면 메뉴
 * 스크롤하면서 지나가는 섹션이 어두우면 헤더 색이 자동으로 바뀐다. (레퍼런스와 같은 동작)
 *
 * Example usage:
 * <Header />
 */
export default function Header() {
  const { pathname } = useLocation();
  const isHome = HOME_PATHS.includes(pathname);
  const activeSectionId = useActiveSection(SECTION_IDS, isHome);
  const [theme, setTheme] = useState('light');
  const [isOpen, setIsOpen] = useState(false);

  // 지나가는 섹션에 맞춰 헤더 색 결정 (스크롤마다 한 번만 계산)
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setTheme(readThemeUnderHeader());
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  // 메뉴가 열려 있는 동안 배경 스크롤 잠금, Esc 로 닫기
  useEffect(() => {
    setScrollLocked(isOpen);
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      setScrollLocked(false);
    };
  }, [isOpen]);

  const currentTo = MENU.find((item) => activeSectionId && item.sections.includes(activeSectionId))?.to;
  const isDark = theme === 'dark';

  return (
    <>
      <header className={`hm-header${isDark ? ' is-dark' : ''}${isOpen ? ' is-open' : ''}`}>
        <RouterLink className="hm-header__logo" to="/" aria-label="김하미 포트폴리오 홈" onClick={() => setIsOpen(false)}>
          <span className="hm-header__logo-serif">Hami</span>
          <span className="hm-header__logo-bold">Kim</span>
        </RouterLink>

        <span className="hm-header__mark" aria-hidden="true">
          <LogoMark />
        </span>

        <div className="hm-header__actions">
          <RouterLink className="hm-lime-button" to="/contact" onClick={() => setIsOpen(false)}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            Contact
          </RouterLink>
          <button
            type="button"
            className="hm-menu-button"
            aria-expanded={isOpen}
            aria-controls="site-menu"
            aria-label={isOpen ? '메뉴 닫기' : '메뉴 열기'}
            onClick={() => setIsOpen((prev) => !prev)}
          >
            <span className="hm-menu-button__bars" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>

      <nav id="site-menu" className={`hm-menu${isOpen ? ' is-open' : ''}`} aria-label="메인 메뉴" aria-hidden={!isOpen}>
        <div className="hm-topo hm-topo--dark" aria-hidden="true" />
        <ul>
          {MENU.map(({ label, to }, index) => (
            <li key={to} style={{ '--i': index }}>
              <RouterLink
                to={to}
                tabIndex={isOpen ? 0 : -1}
                aria-current={currentTo === to ? 'location' : undefined}
                onClick={() => setIsOpen(false)}
              >
                <span className="hm-menu__index">{String(index + 1).padStart(2, '0')}</span>
                {label}
              </RouterLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
