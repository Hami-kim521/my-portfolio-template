import GitHubIcon from '@mui/icons-material/GitHub';

import { CONTACTS, SOCIALS } from '../../data/contact-data';

/**
 * ContactInfo 컴포넌트 - 이메일 / 전화 / 위치 목록과 GitHub 링크
 *
 * Example usage:
 * <ContactInfo />
 */
export default function ContactInfo() {
  return (
    <div className="hm-contact__info">
      <ul className="hm-contact__list">
        {CONTACTS.map(({ id, label, text, href }) => (
          <li key={id}>
            <span className="hm-eyebrow">{label}</span>
            {href ? <a href={href}>{text}</a> : <span>{text}</span>}
          </li>
        ))}
      </ul>
      <div className="hm-contact__socials">
        {SOCIALS.map(({ id, label, href }) => (
          <a
            key={id}
            className="hm-square-button"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
          >
            <GitHubIcon fontSize="small" />
          </a>
        ))}
      </div>
    </div>
  );
}
