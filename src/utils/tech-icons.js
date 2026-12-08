import {
  siCss,
  siFigma,
  siHtml5,
  siJavascript,
  siMui,
  siPostgresql,
  siReact,
  siSupabase,
  siUnsplash,
} from 'simple-icons';

/** 기술 이름(소문자) -> 아이콘. 새 기술은 여기에 추가한다. (없으면 앞 두 글자를 표시) */
const TECH_ICONS = {
  html: siHtml5,
  html5: siHtml5,
  javascript: siJavascript,
  figma: siFigma,
  react: siReact,
  supabase: siSupabase,
  postgresql: siPostgresql,
  css3: siCss,
  css: siCss,
  mui: siMui,
  'unsplash api': siUnsplash,
};

export default function getTechIcon(name) {
  return TECH_ICONS[name.trim().toLowerCase()] ?? null;
}
