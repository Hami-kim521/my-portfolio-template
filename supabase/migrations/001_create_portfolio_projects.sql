-- Supabase 에 create_portfolio_projects 이름으로 적용한 마이그레이션
create table public.projects (
  id bigint generated always as identity primary key,
  title text not null,
  description text not null default '',
  tech_stack text[] not null default '{}',
  detail_url text not null unique check (detail_url ~ '^https?://'),
  -- detail_url 로부터 자동 생성 (직접 입력 불가)
  thumbnail_url text generated always as ('https://image.thum.io/get/' || detail_url) stored,
  contribution smallint check (contribution between 0 and 100),
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.projects is '포트폴리오 Projects 탭';
comment on column public.projects.contribution is '기여도(%)';

create index projects_published_order_idx on public.projects (sort_order, id) where is_published;

create function public.projects_set_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger projects_updated_at
before update on public.projects
for each row execute function public.projects_set_updated_at();

-- 방문자는 게시된 프로젝트 조회만 가능
alter table public.projects enable row level security;

revoke all on public.projects from anon, authenticated;
grant select on public.projects to anon, authenticated;

create policy "게시된 프로젝트는 누구나 조회" on public.projects
for select to anon, authenticated using (is_published);

insert into public.projects (title, description, tech_stack, detail_url, contribution, is_published, sort_order) values
('하이록스 커뮤니티', 'Supabase와 React로 구현한 운동 커뮤니티',
 array['React','Supabase','PostgreSQL','CSS3'], 'https://hami-kim521.github.io/my-community/', 100, true, 1),
('부산 역사 투어 / 여행 앱', '모바일 퍼스트 소셜 미디어 웹앱',
 array['React','Supabase','Unsplash API','MUI'], 'https://hami-kim521.github.io/mini_sns/', 100, true, 2);
