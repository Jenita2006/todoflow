export type Category = 'Personal' | 'Study' | 'Work' | 'Other';

export type Priority = 'low' | 'medium' | 'high';

export type TabId = 'home' | 'tasks' | 'calendar' | 'settings';

export type TaskFilterTab = 'today' | 'upcoming' | 'completed';

export type ThemeMode = 'light' | 'dark';

export type AccentId = 'lavender' | 'sage' | 'sky' | 'rose' | 'peach';

export interface Task {
  id: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD in local time
  priority: Priority;
  category: Category;
  completed: boolean;
  completedAt?: string;
  createdAt: string;
}

export interface NotificationSettings {
  dailyReminder: boolean;
  reminderTime: string; // HH:MM
  highlightUrgent: boolean;
}

export interface AppSettings {
  displayName: string;
  theme: ThemeMode;
  accent: AccentId;
  notifications: NotificationSettings;
}

export interface AccentPalette {
  id: AccentId;
  label: string;
  swatch: string;
  light: {
    accent: string;
    hover: string;
    soft: string;
    ink: string;
    ring: string;
  };
  dark: {
    accent: string;
    hover: string;
    soft: string;
    ink: string;
    ring: string;
  };
}
