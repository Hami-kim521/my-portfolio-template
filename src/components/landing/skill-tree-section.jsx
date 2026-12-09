import { useLayoutEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';

import usePortfolio from '../../hooks/use-portfolio';
import { prefersReducedMotion } from '../../lib/smooth-scroll';
import SkillIcon from '../about/skill-icon';

const COLUMN_COUNT = 4;

/**
 * 스킬을 열(column)에 번갈아 나눈다. 짝수 열은 CSS 로 아래로 내려 엇갈린 배치를 만든다.
 * @param {Array} skills - 스킬 목록
 * @returns {Array[]} 열별 [{ skill, number }]
 */
function splitIntoColumns(skills) {
  const columns = Array.from({ length: COLUMN_COUNT }, () => []);
  skills.forEach((skill, index) => {
    columns[index % COLUMN_COUNT].push({ skill, number: index + 1 });
  });
  return columns;
}

/**
 * SkillCard - 노치(깎인 모서리) 라벨이 달린 스킬 카드. 마우스를 올리면 카드가 살짝 기울어진다.
 */
function SkillCard({ skill, number }) {
  const cardRef = useRef(null);

  const handleMove = (event) => {
    if (prefersReducedMotion()) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    gsap.to(cardRef.current, { rotationY: nx * 12, rotationX: -ny * 12, transformPerspective: 900, duration: 0.5, ease: 'power3.out' });
  };
  const handleLeave = () => {
    gsap.to(cardRef.current, { rotationY: 0, rotationX: 0, duration: 0.7, ease: 'power3.out' });
  };

  return (
    <li className="hm-skill" ref={cardRef} tabIndex={0} onPointerMove={handleMove} onPointerLeave={handleLeave}>
      <span className="hm-skill__number" aria-hidden="true">
        {String(number).padStart(2, '0')}
      </span>
      <span className="hm-skill__icon" aria-hidden="true">
        <SkillIcon name={skill.name} size={104} />
      </span>
      <p className="hm-skill__desc">{skill.description}</p>
      <span className="hm-skill__label">
        {skill.name} <em>{skill.category}</em>
      </span>
    </li>
  );
}

/**
 * SkillTreeSection 컴포넌트 - 스킬 "홀 오브 페임" (레퍼런스의 Helmets 섹션)
 * 검은 배경에 노치 카드가 엇갈린 열로 배치되고, 스크롤하면 카드가 차례로 올라온다.
 * 스킬은 PortfolioContext 에서 가져온다.
 *
 * Example usage:
 * <SkillTreeSection />
 */
export default function SkillTreeSection() {
  const { aboutMeData } = usePortfolio();
  const sectionRef = useRef(null);
  const columns = useMemo(() => splitIntoColumns(aboutMeData.skills), [aboutMeData.skills]);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const section = sectionRef.current;
    const ctx = gsap.context(() => {
      gsap.from(section.querySelectorAll('.hm-skill'), {
        opacity: 0,
        y: 80,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: { trigger: section.querySelector('.hm-skills__grid'), start: 'top 80%' },
      });
    }, section);
    return () => ctx.revert();
  }, [aboutMeData.skills]);

  return (
    <section
      id="skill-tree"
      className="hm-skills"
      data-theme="dark"
      aria-labelledby="skills-title"
      ref={sectionRef}
    >
      <header className="hm-skills__head">
        <h2 id="skills-title" className="hm-title">
          <span className="hm-title__bold">Tools</span>
          <span className="hm-title__serif">of the trade</span>
        </h2>
        <p className="hm-skills__intro">
          Figma, Photoshop, Illustrator 로 디자인 시안을 만들고, HTML · CSS · JavaScript · React 로 직접
          구현하는 데 쓰는 도구들이에요.
        </p>
      </header>

      <ul className="hm-skills__grid" aria-label="스킬 목록">
        {columns.map((column, index) => (
          <li key={index} className="hm-skills__col" aria-hidden={column.length === 0}>
            <ul>
              {column.map(({ skill, number }) => (
                <SkillCard key={skill.id} skill={skill} number={number} />
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
