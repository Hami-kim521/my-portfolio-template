import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

import ProjectStatus from '../projects/project-status';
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
  // /, /about, /projects 는 같은 홈 화면이므로 다시 그리지 않도록 같은 key 를 사용
  const pageKey = pathname === '/projects' || pathname === '/about' ? '/' : pathname;

  return (
    <Box sx={{ width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <Box
        component="main"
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
    </Box>
  );
}
