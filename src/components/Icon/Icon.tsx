import activity from '../../assets/figma/activity.svg';
import activityDisabled from '../../assets/figma/activity-disabled.svg';
import arrowRight from '../../assets/figma/arrow-right.svg';
import arrowRightDisabled from '../../assets/figma/arrow-right-disabled.svg';
import arrowRightInverse from '../../assets/figma/arrow-right-inverse.svg';
import bookOpen from '../../assets/figma/book-open.svg';
import chevronDown from '../../assets/figma/chevron-down.svg';
import chevronDownDisabled from '../../assets/figma/chevron-down-disabled.svg';
import circlePlus from '../../assets/figma/circle-plus.svg';
import circlePlusDisabled from '../../assets/figma/circle-plus-disabled.svg';
import fileText from '../../assets/figma/file-text.svg';
import image from '../../assets/figma/image.svg';
import imageDisabled from '../../assets/figma/image-disabled.svg';
import layers from '../../assets/figma/layers.svg';
import layersDisabled from '../../assets/figma/layers-disabled.svg';
import messageSquare from '../../assets/figma/message-square.svg';
import refreshCw from '../../assets/figma/refresh-cw.svg';
import search from '../../assets/figma/search.svg';
import searchDisabled from '../../assets/figma/search-disabled.svg';
import searchInverse from '../../assets/figma/search-inverse.svg';
import shieldCheck from '../../assets/figma/shield-check.svg';
import trendingUp from '../../assets/figma/trending-up.svg';
import styles from './Icon.module.css';

/**
 * Figma 아이콘 컴포넌트(14×14, stroke 1)를 그대로 내보낸 SVG.
 * 색은 SVG에 고정돼 있으므로 tone별 파일을 사용한다.
 * - default: icon-neutral-secondary (#6A6E72)
 * - disabled: icon-neutral-tertiary (#A2A4A7) — Figma에 변형이 없으면 opacity로 근사
 * - inverse: icon-neutral-inverse (#FFFFFF)
 */
const ICONS = {
  activity: { default: activity, disabled: activityDisabled },
  'arrow-right': { default: arrowRight, disabled: arrowRightDisabled, inverse: arrowRightInverse },
  'book-open': { default: bookOpen },
  'chevron-down': { default: chevronDown, disabled: chevronDownDisabled },
  'circle-plus': { default: circlePlus, disabled: circlePlusDisabled },
  'file-text': { default: fileText },
  image: { default: image, disabled: imageDisabled },
  layers: { default: layers, disabled: layersDisabled },
  'message-square': { default: messageSquare },
  'refresh-cw': { default: refreshCw },
  search: { default: search, disabled: searchDisabled, inverse: searchInverse },
  'shield-check': { default: shieldCheck },
  'trending-up': { default: trendingUp },
} as const;

export type IconName = keyof typeof ICONS;
export type IconTone = 'default' | 'disabled' | 'inverse';

type IconProps = {
  name: IconName;
  tone?: IconTone;
  className?: string;
};

export function Icon({ name, tone = 'default', className }: IconProps) {
  const set: Partial<Record<IconTone, string>> = ICONS[name];
  const src = set[tone] ?? set.default!;
  const approximated = tone === 'disabled' && !set.disabled;
  const cls = [styles.icon, approximated ? styles.approxDisabled : '', className ?? ''].filter(Boolean).join(' ');
  return <img src={src} alt="" aria-hidden="true" width={14} height={14} className={cls} />;
}
