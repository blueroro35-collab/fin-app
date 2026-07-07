import {
  Repeat,
  Smartphone,
  ShieldCheck,
  Dumbbell,
  Package,
  GraduationCap,
  Home,
  MoreHorizontal,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { Category } from '../types';

export interface CategoryMeta {
  key: Category;
  label: string;
  icon: LucideIcon;
  color: string;
}

export const CATEGORIES: CategoryMeta[] = [
  { key: '구독', label: '구독', icon: Repeat, color: '#3182F6' },
  { key: '통신', label: '통신', icon: Smartphone, color: '#00C471' },
  { key: '보험', label: '보험', icon: ShieldCheck, color: '#0F62FE' },
  { key: '운동', label: '운동', icon: Dumbbell, color: '#FF6B35' },
  { key: '렌탈', label: '렌탈', icon: Package, color: '#00A0E9' },
  { key: '교육', label: '교육', icon: GraduationCap, color: '#8E5CFF' },
  { key: '주거', label: '주거', icon: Home, color: '#52616B' },
  { key: '기타', label: '기타', icon: MoreHorizontal, color: '#8B95A1' },
];

export function categoryMeta(key: Category): CategoryMeta {
  return CATEGORIES.find((c) => c.key === key) ?? CATEGORIES[CATEGORIES.length - 1];
}
