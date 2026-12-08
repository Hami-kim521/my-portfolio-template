import usePortfolio from '../../hooks/use-portfolio';
import SkillsSection from '../about/skills-section';

/**
 * SkillTreeSection 컴포넌트 - Home 페이지의 Skills 섹션 (카테고리별 전체 스킬)
 * 스킬은 PortfolioContext 에서 가져온다.
 *
 * Example usage:
 * <SkillTreeSection />
 */
export default function SkillTreeSection() {
  const { aboutMeData } = usePortfolio();
  return <SkillsSection id="skill-tree" skills={aboutMeData.skills} />;
}
