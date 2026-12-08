import { useMemo, useState } from 'react';

import PortfolioContext from './portfolio-context';
import { aboutMeData as initialAboutMe, skillsData as initialSkills } from '../data/about-me-data';

const HOME_SKILL_COUNT = 4;
const SUMMARY_LENGTH = 100;

/** 긴 글을 summary 길이에서 자르고, 잘렸을 때만 "..."를 붙인다. */
const summarize = (text) =>
  text.length > SUMMARY_LENGTH ? `${text.slice(0, SUMMARY_LENGTH)}...` : text;

/**
 * PortfolioProvider - About Me 데이터(기본 정보, 콘텐츠 섹션, 스킬)를 앱 전체에서 공유한다.
 * 데이터를 setAboutMeData 로 바꾸면 이 데이터를 쓰는 모든 화면이 바로 갱신된다.
 *
 * Example usage:
 * <PortfolioProvider><App /></PortfolioProvider>
 */
export function PortfolioProvider({ children }) {
  const [aboutMeData, setAboutMeData] = useState({ ...initialAboutMe, skills: initialSkills });

  // 홈용 요약 데이터 - aboutMeData 가 바뀔 때만 다시 계산한다.
  // (sort 는 원본 배열을 바꾸므로 복사본을 정렬한다.)
  const homeData = useMemo(
    () => ({
      content: aboutMeData.sections
        .filter((section) => section.showInHome)
        .map(({ id, title, content }) => ({ id, title, summary: summarize(content) })),
      skills: [...aboutMeData.skills]
        .sort((a, b) => b.level - a.level)
        .slice(0, HOME_SKILL_COUNT),
      basicInfo: aboutMeData.basicInfo,
    }),
    [aboutMeData],
  );

  // value 객체를 고정해 두어 관련 없는 리렌더링으로 구독 컴포넌트가 다시 그려지지 않게 한다.
  const value = useMemo(
    () => ({ aboutMeData, setAboutMeData, homeData }),
    [aboutMeData, homeData],
  );

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}
