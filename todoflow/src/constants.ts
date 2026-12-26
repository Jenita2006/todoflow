import type { AccentPalette, AppSettings, Category, Priority, Task } from './types';

export const TASKS_STORAGE_KEY = 'todoflow_tasks_v1';
export const SETTINGS_STORAGE_KEY = 'todoflow_settings_v1';

export const CATEGORIES: Category[] = ['Personal', 'Study', 'Work', 'Other'];

export const CATEGORY_META: Record<
  Category,
  {
    label: string;
    dotColor: string;
    textLight: string;
    textDark: string;
    barColor: string;
  }
> = {
  Personal: {
    label: 'Personal',
    dotColor: '#D97B93',
    textLight: 'text-[#A84A63]',
    textDark: 'dark:text-[#F0A6B8]',
    barColor: '#D97B93',
  },
  Study: {
    label: 'Study',
    dotColor: '#6D85D9',
    textLight: 'text-[#3F56AC]',
    textDark: 'dark:text-[#A4B7F5]',
    barColor: '#6D85D9',
  },
  Work: {
    label: 'Work',
    dotColor: '#4B9B82',
    textLight: 'text-[#2D705B]',
    textDark: 'dark:text-[#86CFB6]',
    barColor: '#4B9B82',
  },
  Other: {
    label: 'Other',
    dotColor: '#C98A4B',
    textLight: 'text-[#8F5C29]',
    textDark: 'dark:text-[#E5B887]',
    barColor: '#C98A4B',
  },
};

export const PRIORITY_META: Record<
  Priority,
  {
    label: string;
    rank: number;
    textClass: string;
    activeClass: string;
  }
> = {
  low: {
    label: 'Low',
    rank: 1,
    textClass: 'text-[#526074] dark:text-[#94A3B8]',
    activeClass:
      'bg-[#EEF2F6] text-[#334155] border-[#CBD5E1] dark:bg-[#232B3A] dark:text-[#E2E8F0] dark:border-[#3A465C]',
  },
  medium: {
    label: 'Medium',
    rank: 2,
    textClass: 'text-[#A2621A] dark:text-[#E8B16D]',
    activeClass:
      'bg-[#FDF4E7] text-[#925411] border-[#ECCFA3] dark:bg-[#332717] dark:text-[#F2C388] dark:border-[#5C4426]',
  },
  high: {
    label: 'High',
    rank: 3,
    textClass: 'text-[#B43C4B] dark:text-[#F28E99]',
    activeClass:
      'bg-[#FDEDEF] text-[#9F2E3D] border-[#F0BCC3] dark:bg-[#361C22] dark:text-[#F6A5AE] dark:border-[#63313B]',
  },
};

export const ACCENT_PALETTES: AccentPalette[] = [
  {
    id: 'lavender',
    label: 'Lavender',
    swatch: '#7B6CF0',
    light: {
      accent: '#6D5CE7',
      hover: '#5B4BD6',
      soft: '#EFEBFD',
      ink: '#4A3BC0',
      ring: 'rgba(109, 92, 231, 0.28)',
    },
    dark: {
      accent: '#8B7CF6',
      hover: '#9C8FFA',
      soft: 'rgba(139, 124, 246, 0.16)',
      ink: '#C5BCFF',
      ring: 'rgba(139, 124, 246, 0.35)',
    },
  },
  {
    id: 'sage',
    label: 'Sage',
    swatch: '#3D8B74',
    light: {
      accent: '#357D67',
      hover: '#2B6855',
      soft: '#EAF5F1',
      ink: '#225948',
      ring: 'rgba(53, 125, 103, 0.28)',
    },
    dark: {
      accent: '#58B397',
      hover: '#6CC2A7',
      soft: 'rgba(88, 179, 151, 0.16)',
      ink: '#9ADAC5',
      ring: 'rgba(88, 179, 151, 0.35)',
    },
  },
  {
    id: 'sky',
    label: 'Sky',
    swatch: '#3B82C4',
    light: {
      accent: '#2F74B5',
      hover: '#266098',
      soft: '#EAF3FC',
      ink: '#1F5385',
      ring: 'rgba(47, 116, 181, 0.28)',
    },
    dark: {
      accent: '#64A4E0',
      hover: '#7AB4EA',
      soft: 'rgba(100, 164, 224, 0.16)',
      ink: '#A8D0F5',
      ring: 'rgba(100, 164, 224, 0.35)',
    },
  },
  {
    id: 'rose',
    label: 'Rose',
    swatch: '#C95B7A',
    light: {
      accent: '#BD4C6D',
      hover: '#A63E5D',
      soft: '#FCEEF2',
      ink: '#8F314D',
      ring: 'rgba(189, 76, 109, 0.28)',
    },
    dark: {
      accent: '#E27E9B',
      hover: '#EA94AD',
      soft: 'rgba(226, 126, 155, 0.16)',
      ink: '#F4B4C6',
      ring: 'rgba(226, 126, 155, 0.35)',
    },
  },
  {
    id: 'peach',
    label: 'Peach',
    swatch: '#C86D42',
    light: {
      accent: '#BA5F34',
      hover: '#A14F28',
      soft: '#FDF0E9',
      ink: '#8A4220',
      ring: 'rgba(186, 95, 52, 0.28)',
    },
    dark: {
      accent: '#E38D63',
      hover: '#ECA17B',
      soft: 'rgba(227, 141, 99, 0.16)',
      ink: '#F5BD9E',
      ring: 'rgba(227, 141, 99, 0.35)',
    },
  },
];

export const getDefaultTheme = (): 'light' | 'dark' => {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

export const DEFAULT_SETTINGS: AppSettings = {
  displayName: '',
  theme: 'light',
  accent: 'lavender',
  notifications: {
    dailyReminder: true,
    reminderTime: '09:00',
    highlightUrgent: true,
  },
};

// Local YYYY-MM-DD formatting (never shifts day due to UTC conversion)
export function toLocalDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTodayString(): string {
  return toLocalDateString(new Date());
}

export function addDaysToDateString(dateStr: string, days: number): string {
  const date = parseLocalDate(dateStr);
  date.setDate(date.getDate() + days);
  return toLocalDateString(date);
}

export function parseLocalDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, (month || 1) - 1, day || 1);
}

export function formatLongDate(dateStr: string): string {
  const date = parseLocalDate(dateStr);
  return date.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
}

export function formatShortDate(dateStr: string): string {
  const today = getTodayString();
  const tomorrow = addDaysToDateString(today, 1);
  const yesterday = addDaysToDateString(today, -1);

  if (dateStr === today) return 'Today';
  if (dateStr === tomorrow) return 'Tomorrow';
  if (dateStr === yesterday) return 'Yesterday';

  const date = parseLocalDate(dateStr);
  const sameYear = date.getFullYear() === new Date().getFullYear();
  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    ...(sameYear ? {} : { year: 'numeric' }),
  });
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export function createStarterTasks(): Task[] {
  const today = getTodayString();
  const tomorrow = addDaysToDateString(today, 1);
  const inThreeDays = addDaysToDateString(today, 3);
  const inFiveDays = addDaysToDateString(today, 5);
  const nowIso = new Date().toISOString();

  return [
    {
      id: 'starter-1',
      title: 'Review weekly goals & priorities',
      description: 'Pick the top three things that matter most this week.',
      date: today,
      priority: 'high',
      category: 'Work',
      completed: false,
      createdAt: nowIso,
    },
    {
      id: 'starter-2',
      title: 'Read two chapters of design notes',
      description: 'Summarize key layout ideas for later reference.',
      date: today,
      priority: 'medium',
      category: 'Study',
      completed: false,
      createdAt: nowIso,
    },
    {
      id: 'starter-3',
      title: 'Pick up fresh groceries',
      description: 'Coffee beans, leafy greens, oats, and berries.',
      date: today,
      priority: 'low',
      category: 'Personal',
      completed: true,
      completedAt: nowIso,
      createdAt: nowIso,
    },
    {
      id: 'starter-4',
      title: 'Prepare project presentation slides',
      description: 'Tighten up key takeaways and export backup PDF.',
      date: tomorrow,
      priority: 'high',
      category: 'Work',
      completed: false,
      createdAt: nowIso,
    },
    {
      id: 'starter-5',
      title: 'Book dentist check-up',
      description: 'Prefer an early morning slot next week.',
      date: inThreeDays,
      priority: 'medium',
      category: 'Personal',
      completed: false,
      createdAt: nowIso,
    },
    {
      id: 'starter-6',
      title: 'Organize digital photo folders',
      description: 'Archive favorites from last month into an album.',
      date: inFiveDays,
      priority: 'low',
      category: 'Other',
      completed: false,
      createdAt: nowIso,
    },
  ];
}

export function generateTaskId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
