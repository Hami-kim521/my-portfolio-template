import useProjects from '../../hooks/use-projects';
import ProjectSlider from '../projects/project-slider';
import ProjectStatus from '../projects/project-status';
import LineReveal from '../ui/line-reveal';
import Typewriter from '../ui/typewriter';

/** 가방 아이콘 대신 쓰는 폴더 아이콘 (레퍼런스 Store 아이브로우의 아이콘 위치) */
function FolderIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
    </svg>
  );
}

/**
 * ProjectsSection 컴포넌트 - Projects 섹션 (레퍼런스의 Store 섹션)
 * 위쪽이 곡선으로 파고드는 밝은 섹션. 제목 아래 설명은 타자기처럼 타이핑된다.
 *
 * Example usage:
 * <ProjectsSection />
 */
export default function ProjectsSection() {
  const { projects, isLoading, hasError, retry } = useProjects();

  let content = <ProjectSlider projects={projects} />;
  if (isLoading) content = <ProjectStatus isLoading />;
  else if (hasError) {
    content = <ProjectStatus message="프로젝트를 불러오지 못했어요." onRetry={retry} />;
  } else if (projects.length === 0) {
    content = <ProjectStatus message="아직 등록된 프로젝트가 없어요." />;
  }

  return (
    <section
      id="projects"
      className="hm-projects"
      data-theme="light"
      aria-labelledby="projects-title"
    >
      <div className="hm-projects__head">
        <p className="hm-eyebrow hm-projects__eyebrow">
          <FolderIcon />
          <LineReveal>Selected works</LineReveal>
        </p>
        <h2 id="projects-title" className="hm-title is-left">
          <span className="hm-title__bold">Designed. Built.</span>
          <span className="hm-title__serif">Shipped.</span>
        </h2>
        <Typewriter text="직접 만들고 배포한 작업들이에요." />
      </div>
      <div className="hm-projects__body">{content}</div>
    </section>
  );
}
