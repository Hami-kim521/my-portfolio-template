import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import { startSmoothScroll } from '../../lib/smooth-scroll';
import ProjectStatus from '../projects/project-status';
import { HOME_PATHS } from '../../utils/home-paths';
import Footer from './footer';
import Header from './header';
import LoadErrorBoundary from './load-error-boundary';

/**
 * PageLayout 컴포넌트 - 떠 있는 헤더 + 본문 + 푸터
 * 홈은 화면 전체 폭을 쓰고, 그 밖의 페이지(프로젝트 상세)는 가운데 정렬된 본문을 쓴다.
 * 부드러운 스크롤(Lenis)은 여기서 한 번만 시작한다.
 *
 * Example usage:
 * <Route element={<PageLayout />}>...</Route>
 */
export default function PageLayout() {
  const { pathname } = useLocation();
  const isHome = HOME_PATHS.includes(pathname);
  // 같은 홈 화면(/, /about, ...)은 다시 그리지 않도록 같은 key 를 사용
  const pageKey = isHome ? '/' : pathname;

  useEffect(() => startSmoothScroll(), []);

  return (
    <div className="hm-app">
      {/* 키보드 사용자가 메뉴를 건너뛰고 본문으로 바로 갈 수 있는 링크 (포커스를 받을 때만 보임) */}
      <a
        className="hm-skip-link"
        href="#main-content"
        onClick={(event) => {
          // HashRouter 주소를 바꾸지 않고 본문으로 포커스만 옮긴다.
          event.preventDefault();
          document.getElementById('main-content')?.focus();
        }}
      >
        본문으로 건너뛰기
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className={isHome ? 'hm-main is-home' : 'hm-main'}>
        <LoadErrorBoundary key={pageKey}>
          <Suspense fallback={<ProjectStatus isLoading />}>
            <Outlet />
          </Suspense>
        </LoadErrorBoundary>
      </main>
      <Footer />
    </div>
  );
}
