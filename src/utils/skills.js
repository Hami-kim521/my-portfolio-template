/** 홈 탭 연동용 스킬 헬퍼 - 원본 배열은 바꾸지 않고 새 배열을 돌려준다. */

/** 숙련도(level) 높은 순으로 정렬 */
export const sortSkillsByLevel = (skills) => [...skills].sort((a, b) => b.level - a.level);

/** 숙련도 상위 n개 */
export const getTopSkills = (skills, n) => sortSkillsByLevel(skills).slice(0, n);

/** isMain 이 true 인 메인 스킬만 (숙련도 순) */
export const getMainSkills = (skills) => sortSkillsByLevel(skills.filter((s) => s.isMain));

/** 카테고리별로 묶기 - 처음 등장한 순서를 유지한다. [[category, skills[]], ...] */
export function groupSkillsByCategory(skills) {
  const groups = new Map();
  skills.forEach((skill) => {
    if (!groups.has(skill.category)) groups.set(skill.category, []);
    groups.get(skill.category).push(skill);
  });
  return [...groups.entries()];
}

/** 카테고리 색 (라이트/다크 모두에서 보이는 중간 톤). 정해지지 않은 카테고리는 순서대로 돌려 쓴다. */
const CATEGORY_COLORS = {
  Frontend: '#4E8A4A',
  Framework: '#3B82C4',
  Design: '#D9822B',
};
const FALLBACK_COLORS = ['#8B5CF6', '#D6456F', '#1E9E9E', '#A3892B'];

export function getCategoryColor(category, index = 0) {
  return CATEGORY_COLORS[category] ?? FALLBACK_COLORS[index % FALLBACK_COLORS.length];
}
