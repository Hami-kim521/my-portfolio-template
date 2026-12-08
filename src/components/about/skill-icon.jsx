import BoltIcon from '@mui/icons-material/Bolt';
import CodeIcon from '@mui/icons-material/Code';
import DiamondIcon from '@mui/icons-material/Diamond';
import GpsFixedIcon from '@mui/icons-material/GpsFixed';
import PaletteIcon from '@mui/icons-material/Palette';
import ScienceIcon from '@mui/icons-material/Science';

/** 데이터의 icon 이름 -> MUI 아이콘. 새 아이콘은 여기에 추가한다. */
const SKILL_ICONS = {
  'orange-diamond': DiamondIcon,
  palette: PaletteIcon,
  zap: BoltIcon,
  atom: ScienceIcon,
  target: GpsFixedIcon,
};

/**
 * SkillIcon 컴포넌트 - 스킬 아이콘 (없는 이름이면 기본 코드 아이콘)
 *
 * Example usage:
 * <SkillIcon name="zap" sx={{ color: '#4E8A4A' }} />
 */
export default function SkillIcon({ name, ...props }) {
  const Icon = SKILL_ICONS[name] ?? CodeIcon;
  return <Icon aria-hidden {...props} />;
}
