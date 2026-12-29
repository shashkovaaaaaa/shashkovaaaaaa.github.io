import type { StaticImageData } from 'next/image';
import type { Locale } from 'next-intl';

import chatgptIcon from '@/assets/images/tools/chatgpt.svg';
import claudeCodeIcon from '@/assets/images/tools/claude-code.svg';
import claudeIcon from '@/assets/images/tools/claude.svg';
import figmaIcon from '@/assets/images/tools/figma.svg';
import { typographDeep } from '@/lib/typograph.mjs';

export type Tool = {
  name: string;
  icon: StaticImageData;
};

// Стек над заголовком (Figma → work-about-* / Frame 37): плитки 60×60 внахлёст, наклон ±16° через одну.
// Иконка 60×60 закрывает плитку целиком, меньше — встаёт по центру белой плитки (Figma).
export const tools: Tool[] = [
  { name: 'Figma', icon: figmaIcon },
  { name: 'Claude', icon: claudeIcon },
  { name: 'ChatGPT', icon: chatgptIcon },
  { name: 'Claude Code', icon: claudeCodeIcon },
];

// Ключевые слова под вступлением (badges group). RU — перевод, в макете только EN.
export const keywords: Record<Locale, string[]> = typographDeep({
  en: [
    'Product Design',
    'B2B',
    'B2C',
    'Marketplace',
    'Mobile App',
    'SaaS',
    'End-to-End design',
    'Design System',
  ],
  ru: [
    'Продуктовый дизайн',
    'B2B',
    'B2C',
    'Маркетплейс',
    'Мобильное приложение',
    'SaaS',
    'End-to-end дизайн',
    'Дизайн-система',
  ],
});
