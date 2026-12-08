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
