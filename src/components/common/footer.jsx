import { Link as RouterLink } from 'react-router-dom';

import { EMAIL, SOCIALS } from '../../data/contact-data';
import usePortfolio from '../../hooks/use-portfolio';
import { scrollToTarget } from '../../lib/smooth-scroll';
import SkillIcon from '../about/skill-icon';
import Signature from '../ui/signature';

const BASE = import.meta.env.BASE_URL;
const THIS_YEAR = new Date().getFullYear();

const PAGES = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
];

/**
 * Footer 컴포넌트 - 라임색 프레임 안의 어두운 패널 (레퍼런스 푸터)
 * 큰 문구와 인물, 페이지/SNS 링크, 흐르는 도구 로고, 연락 버튼으로 구성된다.
 *
 * Example usage:
 * <Footer />
 */
export default function Footer() {
  const { aboutMeData } = usePortfolio();
  const tools = aboutMeData.skills;

  return (
    <footer className="hm-footer">
      <div className="hm-footer__frame">
        <span className="hm-footer__notch" aria-hidden="true" />
        <div className="hm-footer__panel" data-theme="dark">
        <div className="hm-topo hm-topo--dark" aria-hidden="true" />

        <div className="hm-footer__hero">
          <Signature className="hm-footer__sign" />
          <p className="hm-footer__headline">
            <span>Always</span> <span className="is-serif">curious,</span>
            <br />
            <span>always</span> <span className="is-serif">building</span>.
          </p>
        </div>

        <img className="hm-footer__portrait" src={`${BASE}profile-cutout.webp`} alt="" aria-hidden="true" loading="lazy" decoding="async" />

        <nav className="hm-footer__col is-left" aria-label="페이지">
          <p className="hm-eyebrow">Pages</p>
          <ul>
            {PAGES.map(({ label, to }) => (
              <li key={to}>
                <RouterLink to={to}>{label}</RouterLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hm-footer__col is-right">
          <p className="hm-eyebrow">Find me</p>
          <ul>
            {SOCIALS.map(({ id, label, href }) => (
              <li key={id}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a href={EMAIL.href}>Email</a>
            </li>
          </ul>
        </div>

        <ul className="hm-footer__tools" aria-label="사용하는 도구">
          {[...tools, ...tools, ...tools].map((skill, index) => (
            <li key={`${skill.id}-${index}`} aria-hidden={index >= tools.length}>
              <SkillIcon name={skill.name} size={26} />
              {skill.name}
            </li>
          ))}
        </ul>

        <a className="hm-lime-button hm-footer__cta" href={EMAIL.href}>
          Contact me
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </a>
        </div>
      </div>

      <div className="hm-footer__bar">
        <span>© {THIS_YEAR} 김하미</span>
        <button type="button" onClick={() => scrollToTarget(0)}>
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
