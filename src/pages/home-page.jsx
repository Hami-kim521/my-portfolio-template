import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Stack from '@mui/material/Stack';

import AboutMeSection from '../components/landing/about-me-section';
import ContactSection from '../components/landing/contact-section';
import HeroSection from '../components/landing/hero-section';
import ProjectsSection from '../components/landing/projects-section';
import SkillTreeSection from '../components/landing/skill-tree-section';

/**
 * HomePage - Hero / About Me / Skill Tree / Projects / Contact 5개 섹션
 * 주소가 /projects 이면 Projects 섹션으로, / 이면 맨 위로 스크롤한다.
 */
export default function HomePage() {
  // key 는 같은 메뉴를 다시 눌러도 바뀌므로 매번 스크롤된다.
  const { pathname, key } = useLocation();

  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = isReduced ? 'auto' : 'smooth';
    if (pathname === '/projects') {
      document.getElementById('projects')?.scrollIntoView({ behavior });
    } else {
      window.scrollTo({ top: 0, behavior });
    }
  }, [pathname, key]);

  return (
    <Stack spacing={{ xs: 2, md: 3 }}>
      <HeroSection />
      <AboutMeSection />
      <SkillTreeSection />
      <ProjectsSection />
      <ContactSection />
    </Stack>
  );
}
