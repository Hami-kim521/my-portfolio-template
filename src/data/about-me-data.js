/**
 * About Me 데이터 - 내용을 바꾸고 싶다면 이 파일만 고치면 된다.
 * showInHome 이 true 인 섹션은 홈 탭의 About Me 섹션에도 표시된다.
 */
export const aboutMeData = {
  basicInfo: {
    name: '김하미',
    education: 'Northumbria University in Newcastle Upon Tyne',
    major: 'Multidisciplinary Innovation, MA',
    experience: '웹 강사 3년',
    // public 폴더의 이미지 (GitHub Pages 하위 경로에서도 열리도록 BASE_URL 사용)
    photo: `${import.meta.env.BASE_URL}profile-character.svg`,
  },
  sections: [
    {
      id: 'dev-story',
      title: '나의 개발 스토리',
      content:
        '코딩을 처음 배웠을 때의 신선한 충격으로 코딩이 재밌었습니다. 내가 디자인 프로그램으로 만든 것을 직접 구현해 결과물을 만들어내는 과정이 좋았습니다.',
      showInHome: true,
    },
    {
      id: 'philosophy',
      title: '개발 철학',
      content: '재사용을 생각한 효율적인 코드 짜기',
      showInHome: true,
    },
    {
      id: 'personal',
      title: '개인적인 이야기',
      content: '크로스핏, 하이록스, 호기심이 많음, 도전 정신, 외향적인',
      showInHome: false,
    },
  ],
};

/**
 * 스킬 데이터
 * - level: 화면에는 보이지 않고, 정렬/상위 N개 선택에만 쓰는 값
 * - isMain: 홈 탭에 보여 줄 메인 스킬 여부
 * - icon: components/about/skill-icon.jsx 의 SKILL_ICONS 키
 */
export const skillsData = [
  {
    id: 1,
    icon: 'orange-diamond',
    name: 'HTML',
    level: 80,
    category: 'Frontend',
    description: '시맨틱 태그로 의미 있는 웹 문서 구조를 만듭니다.',
    isMain: true,
  },
  {
    id: 2,
    icon: 'palette',
    name: 'CSS',
    level: 75,
    category: 'Frontend',
    description: '반응형 레이아웃과 디자인 시스템 변수를 활용해 화면을 꾸밉니다.',
    isMain: true,
  },
  {
    id: 3,
    icon: 'zap',
    name: 'JavaScript',
    level: 70,
    category: 'Frontend',
    description: '화면에 동작과 데이터를 연결합니다.',
    isMain: true,
  },
  {
    id: 4,
    icon: 'atom',
    name: 'React',
    level: 60,
    category: 'Framework',
    description: '재사용 가능한 컴포넌트로 UI를 설계합니다.',
    isMain: true,
  },
  {
    id: 5,
    icon: 'target',
    name: 'Figma',
    level: 65,
    category: 'Design',
    description: '시안을 디자인하고 그 결과를 직접 구현으로 이어갑니다.',
    isMain: false,
  },
];
