-- 슬라이드 동작 확인용 데모 데이터 (테스트가 끝나면 아래 delete 문으로 삭제)
-- delete from public.projects where title like '[데모]%';

insert into public.projects (title, description, tech_stack, detail_url, is_published, sort_order) values
('[데모] 포트폴리오 웹사이트', '슬라이드 테스트용 데모 데이터입니다',
 array['React','MUI','Supabase'], 'https://hami-kim521.github.io/my-portfolio/', true, 101),
('[데모] 방명록 서비스', '긴 설명도 말줄임표 없이 모두 보이는지 확인하기 위한 데모 데이터입니다',
 array['React','Supabase','PostgreSQL'], 'https://hami-kim521.github.io/my-portfolio-template/?demo=2', true, 102),
('[데모] 이름이 아주 긴 프로젝트의 줄바꿈 확인용 카드', '제목 줄바꿈 테스트',
 array['React','CSS3'], 'https://hami-kim521.github.io/my-community/?demo=3', true, 103),
('[데모] 여행 기록 앱', '슬라이드 테스트용 데모 데이터입니다',
 array['React','Unsplash API'], 'https://hami-kim521.github.io/mini_sns/?demo=4', true, 104),
('[데모] 운동 기록 보드', '슬라이드 테스트용 데모 데이터입니다',
 array['React','Supabase','MUI','CSS3'], 'https://hami-kim521.github.io/my-community/?demo=5', true, 105);
