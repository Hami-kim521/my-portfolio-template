import { useMemo, useState } from 'react';

import PortfolioContext from './portfolio-context';
import { aboutMeData as initialAboutMe, skillsData as initialSkills } from '../data/about-me-data';

/**
 * PortfolioProvider - About Me 데이터(기본 정보, 콘텐츠 섹션, 스킬)를 앱 전체에서 공유한다.
 * 데이터를 setAboutMeData 로 바꾸면 이 데이터를 쓰는 모든 화면이 바로 갱신된다.
 *
 * Example usage:
 * <PortfolioProvider><App /></PortfolioProvider>
 */
export function PortfolioProvider({ children }) {
  const [aboutMeData, setAboutMeData] = useState({ ...initialAboutMe, skills: initialSkills });

  // value 객체를 고정해 두어 관련 없는 리렌더링으로 구독 컴포넌트가 다시 그려지지 않게 한다.
  const value = useMemo(() => ({ aboutMeData, setAboutMeData }), [aboutMeData]);

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}
