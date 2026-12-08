import { skillsData } from '../../data/about-me-data';
import SkillsSection from '../about/skills-section';

/**
 * SkillTreeSection 컴포넌트 - Home 페이지의 Skills 섹션 (카테고리별 전체 스킬)
 *
 * Example usage:
 * <SkillTreeSection />
 */
export default function SkillTreeSection() {
  return <SkillsSection id="skill-tree" skills={skillsData} />;
}
