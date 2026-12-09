import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import AboutMeSection from '../components/landing/about-me-section';
import ContactSection from '../components/landing/contact-section';
import DuoSection from '../components/landing/duo-section';
import HeroSection from '../components/landing/hero-section';
import MarqueeSection from '../components/landing/marquee-section';
import ProjectsSection from '../components/landing/projects-section';
import SkillTreeSection from '../components/landing/skill-tree-section';
import StatementSection from '../components/landing/statement-section';
import { scrollToTarget } from '../lib/smooth-scroll';

/** 메뉴 주소 -> 스크롤할 섹션 id (없으면 맨 위) */
const SECTION_BY_PATH = {
  '/about': 'about-me',
  '/skills': 'skill-tree',
  '/projects': 'projects',
  '/contact': 'contact',
};

/**
 * HomePage - 레퍼런스 사이트 구성을 따른 한 페이지 포트폴리오
 * Hero → Message → Statement → About(가로 스크롤) → Design/Code → Skills → Projects → Contact
 * 메뉴를 누르면 주소(/, /about, /skills, /projects, /contact)에 맞는 섹션으로 스크롤한다.
 */
export default function HomePage() {
  // key 는 같은 메뉴를 다시 눌러도 바뀌므로 매번 스크롤된다.
  const { pathname, key } = useLocation();

  useEffect(() => {
    const sectionId = SECTION_BY_PATH[pathname];
    const target = sectionId ? document.getElementById(sectionId) : 0;
    if (target !== null) scrollToTarget(target);
  }, [pathname, key]);

  return (
    <>
      <HeroSection />
      {/* 두 어두운 섹션이 하나의 등고선 배경을 공유한다. 히어로 위로 올라오며 덮는다. */}
      <div className="hm-dark">
        <div className="hm-topo hm-topo--dark" aria-hidden="true" />
        <MarqueeSection />
        <StatementSection />
      </div>
      {/* 밝은 섹션들도 두 묶음으로 나눠 등고선 배경을 이어 준다. */}
      <div className="hm-light hm-light--first">
        <div className="hm-topo" aria-hidden="true" />
        <AboutMeSection />
        <DuoSection />
      </div>
      <SkillTreeSection />
      <div className="hm-light hm-light--curve">
        <div className="hm-topo" aria-hidden="true" />
        <ProjectsSection />
        <ContactSection />
      </div>
    </>
  );
}
