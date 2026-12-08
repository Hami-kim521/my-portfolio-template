import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Stack from '@mui/material/Stack';

import AboutMeSection from '../components/landing/about-me-section';
import ContactSection from '../components/landing/contact-section';
import HeroSection from '../components/landing/hero-section';
import ProjectsSection from '../components/landing/projects-section';
import SkillTreeSection from '../components/landing/skill-tree-section';

/** 메뉴 주소 -> 스크롤할 섹션 id (없으면 맨 위) */
const SECTION_BY_PATH = {
  '/about': 'about-me',
  '/projects': 'projects',
  '/contact': 'contact',
};

/**
 * HomePage - Hero / About Me / Skills / Projects / Contact 5개 섹션을 한 페이지에 모두 보여 준다.
 * 메뉴를 누르면 주소(/, /about, /projects)에 맞는 섹션으로 스크롤한다.
 */
export default function HomePage() {
  // key 는 같은 메뉴를 다시 눌러도 바뀌므로 매번 스크롤된다.
  const { pathname, key } = useLocation();

  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = isReduced ? 'auto' : 'smooth';
    const sectionId = SECTION_BY_PATH[pathname];
    if (sectionId) {
      document.getElementById(sectionId)?.scrollIntoView({ behavior });
    } else {
      window.scrollTo({ top: 0, behavior });
    }
  }, [pathname, key]);

  return (
    <Stack spacing={{ xs: 3, md: 6 }}>
      <HeroSection />
      <AboutMeSection />
      <SkillTreeSection />
      <ProjectsSection />
      <ContactSection />
    </Stack>
  );
}
