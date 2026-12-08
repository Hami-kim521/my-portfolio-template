import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

import ProjectStatus from '../projects/project-status';
import { HOME_PATHS } from '../../utils/home-paths';
import Footer from './footer';
import Header from './header';
import LoadErrorBoundary from './load-error-boundary';

/**
 * PageLayout 컴포넌트 - 헤더 + 중앙정렬된 페이지 본문
 *
 * Example usage:
 * <Route element={<PageLayout />}>...</Route>
 */
export default function PageLayout() {
  const { pathname } = useLocation();
  // /, /about, /projects, /contact 는 같은 홈 화면이므로 다시 그리지 않도록 같은 key 를 사용
  const pageKey = HOME_PATHS.includes(pathname) ? '/' : pathname;

  return (
    <Box sx={{ width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* 키보드 사용자가 메뉴를 건너뛰고 본문으로 바로 갈 수 있는 링크 (포커스를 받을 때만 보임) */}
      <Box
        component="a"
        href="#main-content"
        onClick={(event) => {
          // HashRouter 주소를 바꾸지 않고 본문으로 포커스만 옮긴다.
          event.preventDefault();
          document.getElementById('main-content')?.focus();
        }}
        sx={{
          position: 'absolute',
          left: 16,
          top: -100,
          zIndex: (theme) => theme.zIndex.tooltip,
          px: 2,
          py: 1,
          borderRadius: 1,
          bgcolor: 'var(--color-button-primary)',
          color: 'var(--color-button-text)',
          fontWeight: 600,
          textDecoration: 'none',
          '&:focus': { top: 8 },
        }}
      >
        본문으로 건너뛰기
      </Box>
      <Header />
      <Box
        component="main"
        id="main-content"
        tabIndex={-1}
        sx={{
          flex: 1,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          py: { xs: 2, md: 4 },
        }}
      >
        <Container maxWidth="md" sx={{ py: 4, px: { xs: 2, md: 3 } }}>
          <LoadErrorBoundary key={pageKey}>
            <Suspense fallback={<ProjectStatus isLoading />}>
              <Outlet />
            </Suspense>
          </LoadErrorBoundary>
        </Container>
      </Box>
      <Footer />
    </Box>
  );
}
