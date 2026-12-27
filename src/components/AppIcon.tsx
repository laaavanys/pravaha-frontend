import type { CSSProperties } from 'react';
import {
  Bell, Brain, Building2, Calendar, ChartColumn, CircleCheck, ClipboardList, Code2, FileText,
  Flame, GraduationCap, Handshake, Info, Lightbulb, Megaphone, MessageSquare, Rocket, Settings,
  Sparkles, Star, Target, ThumbsUp, TrendingUp, TriangleAlert, Trophy, Wrench, Zap, BookOpen,
} from 'lucide-react';

const icons = {
  bell: Bell, brain: Brain, building: Building2, calendar: Calendar, chart: ChartColumn,
  check: CircleCheck, clipboard: ClipboardList, code: Code2, file: FileText, flame: Flame,
  graduation: GraduationCap, handshake: Handshake, info: Info, lightbulb: Lightbulb,
  megaphone: Megaphone, message: MessageSquare, rocket: Rocket, settings: Settings,
  sparkles: Sparkles, star: Star, target: Target, 'thumbs-up': ThumbsUp, trending: TrendingUp,
  warning: TriangleAlert, trophy: Trophy, wrench: Wrench, zap: Zap, book: BookOpen,
};

export type IconName = keyof typeof icons;

/** Renders an icon by name, sized and aligned to sit inline with text by default. */
export function AppIcon({ name, size = 14, color, style }: {
  name: IconName; size?: number; color?: string; style?: CSSProperties;
}) {
  const Icon = icons[name];
  return (
    <Icon
      size={size}
      color={color}
      aria-hidden="true"
      style={{ display: 'inline-block', verticalAlign: '-0.15em', flexShrink: 0, ...style }}
    />
  );
}

/** Icon and accent colour for each notification type. */
export const notificationIcons: Record<string, { name: IconName; color: string }> = {
  'assignment-deadline': { name: 'clipboard', color: '#ef4444' },
  'assignment-evaluated': { name: 'check', color: '#10b981' },
  'achievement': { name: 'trophy', color: '#f59e0b' },
  'mentor-request': { name: 'handshake', color: '#0891b2' },
  'mentor-response': { name: 'message', color: '#0891b2' },
  'announcement': { name: 'megaphone', color: '#818cf8' },
  'system': { name: 'settings', color: '#94a3b8' },
};

export const defaultNotificationIcon: { name: IconName; color: string } = { name: 'bell', color: '#94a3b8' };
