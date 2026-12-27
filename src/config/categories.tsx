import {
  Compass,
  Mountain,
  Palette,
  Sofa,
  Sparkles,
  UtensilsCrossed,
  type LucideIcon,
} from 'lucide-react';
import type { CategoryId, Setting, Stage } from '../types';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  en: string;
  caption: string;
  icon: LucideIcon;
  /** 用于图标和进度条的点缀色 */
  color: string;
  soft: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'icebreaker',
    label: '破冰热身',
    en: 'ICEBREAKER',
    caption: '先让气氛松下来',
    icon: Sparkles,
    color: '#8A5A12',
    soft: '#F5E8CB',
  },
  {
    id: 'city',
    label: '城市漫游',
    en: 'CITY WALK',
    caption: '把城市走成约会现场',
    icon: Compass,
    color: '#45664F',
    soft: '#E2ECE4',
  },
  {
    id: 'table',
    label: '餐桌时光',
    en: 'TABLE TIME',
    caption: '好好吃饭，顺便好好聊天',
    icon: UtensilsCrossed,
    color: '#A44A29',
    soft: '#F6E1D6',
  },
  {
    id: 'craft',
    label: '动手同乐',
    en: 'MAKE & PLAY',
    caption: '手忙着，尴尬就闲着',
    icon: Palette,
    color: '#4C6584',
    soft: '#E2EAF3',
  },
  {
    id: 'trip',
    label: '周末出逃',
    en: 'WEEKEND ESCAPE',
    caption: '把约会半径扩大一点',
    icon: Mountain,
    color: '#626524',
    soft: '#EAECCE',
  },
  {
    id: 'home',
    label: '宅家慢聊',
    en: 'COZY HOME',
    caption: '给已经安心的两个人',
    icon: Sofa,
    color: '#864C62',
    soft: '#F3E1E8',
  },
];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((category) => [category.id, category]),
) as Record<CategoryId, CategoryMeta>;

export const SETTING_LABEL: Record<Setting, string> = {
  indoor: '室内',
  outdoor: '室外',
  either: '室内外皆可',
};

export const STAGES: Stage[] = ['初次见面', '暧昧升温', '稳定期保鲜'];
