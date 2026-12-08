import { Link as RouterLink, useLocation } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

import useActiveSection from '../../hooks/use-active-section';
import { HOME_PATHS } from '../../utils/home-paths';

const TABS = [
  { label: 'Home', to: '/' },
  { label: 'About Me', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
];


/** 섹션 id -> 선택할 메뉴 (모두 메뉴가 있음) */
const TAB_BY_SECTION = {
  hero: '/',
  'about-me': '/about',
  'skill-tree': '/about',
  projects: '/projects',
  contact: '/contact',
};
const SECTION_IDS = Object.keys(TAB_BY_SECTION);

/**
 * Header 컴포넌트 - 로고와 Home / About Me / Projects / Contact 탭 네비게이션
 * 메뉴를 누르면 해당 섹션으로 이동하고, 스크롤하면 지금 보는 섹션의 메뉴가 선택된다.
 *
 * Example usage:
 * <Header />
 */
export default function Header() {
  const { pathname } = useLocation();
  const isHome = HOME_PATHS.includes(pathname);
  const activeSectionId = useActiveSection(SECTION_IDS, isHome);

  // 하위 경로(/projects/1)에서도 상위 탭을 선택 상태로 표시
  const section = `/${pathname.split('/')[1]}`;
  let current = TABS.some((tab) => tab.to === section) ? section : false;
  // 홈에서는 지금 보고 있는 섹션을 따른다. (아직 모르면 주소 기준)
  if (activeSectionId && activeSectionId in TAB_BY_SECTION) {
    current = TAB_BY_SECTION[activeSectionId];
  }

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: 'var(--color-bg-primary)',
        color: 'var(--color-text-primary)',
        borderTop: '2px solid var(--color-primary)',
      }}
    >
      <Container maxWidth="md" sx={{ px: { xs: 2, md: 3 } }}>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Box
            sx={{
              py: 1.5,
              fontSize: { xs: 17, sm: 20 },
              fontWeight: 700,
              color: 'var(--color-text-secondary)',
            }}
          >
            My<Box component="span" sx={{ color: 'var(--color-primary)' }}>Portfolio</Box>
          </Box>

          <Tabs
            value={current}
            aria-label="메인 메뉴"
            slotProps={{ indicator: { sx: { display: 'none' } } }}
            sx={{ ml: { xs: -0.875, sm: 0 } }}
          >
            {TABS.map(({ label, to }) => (
              <Tab
                key={to}
                label={label}
                value={to}
                component={RouterLink}
                aria-current={current === to ? 'location' : undefined}
                to={to}
                sx={{
                  minWidth: 0,
                  px: { xs: 0.875, sm: 2 },
                  textTransform: 'none',
                  fontSize: { xs: '0.875rem', sm: '1rem' },
                  color: 'var(--color-text-primary)',
                  fontWeight: 600,
                  transition: 'color 0.15s ease-out',
                  '&:hover': { color: 'var(--color-link-hover)' },
                  '&.Mui-selected': { color: 'var(--color-link-hover)', fontWeight: 700 },
                }}
              />
            ))}
          </Tabs>
        </Box>
      </Container>
    </AppBar>
  );
}
