import { useEffect, useState } from 'react';
import {
  ACCENT_PALETTES,
  DEFAULT_SETTINGS,
  SETTINGS_STORAGE_KEY,
  TASKS_STORAGE_KEY,
  createStarterTasks,
  getDefaultTheme,
} from '../constants';
import type { AppSettings, Task } from '../types';

export function useTasksState() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const raw = localStorage.getItem(TASKS_STORAGE_KEY);
      if (raw !== null) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Fallback to starter tasks if storage is unreadable
    }
    return createStarterTasks();
  });

  useEffect(() => {
    try {
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage quota issues quietly
    }
  }, [tasks]);

  return [tasks, setTasks] as const;
}

export function useSettingsState() {
  const [settings, setSettings] = useState<AppSettings>(() => {
    try {
      const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<AppSettings>;
        return {
          displayName: typeof parsed.displayName === 'string' ? parsed.displayName : '',
          theme: parsed.theme === 'dark' || parsed.theme === 'light' ? parsed.theme : getDefaultTheme(),
          accent: ACCENT_PALETTES.some((p) => p.id === parsed.accent)
            ? parsed.accent!
            : DEFAULT_SETTINGS.accent,
          notifications: {
            dailyReminder:
              typeof parsed.notifications?.dailyReminder === 'boolean'
                ? parsed.notifications.dailyReminder
                : DEFAULT_SETTINGS.notifications.dailyReminder,
            reminderTime:
              typeof parsed.notifications?.reminderTime === 'string'
                ? parsed.notifications.reminderTime
                : DEFAULT_SETTINGS.notifications.reminderTime,
            highlightUrgent:
              typeof parsed.notifications?.highlightUrgent === 'boolean'
                ? parsed.notifications.highlightUrgent
                : DEFAULT_SETTINGS.notifications.highlightUrgent,
          },
        };
      }
    } catch {
      // Ignore parse errors
    }
    return {
      ...DEFAULT_SETTINGS,
      theme: getDefaultTheme(),
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage errors
    }
  }, [settings]);

  // Keep <html> dark class, CSS custom properties, and theme-color synced
  useEffect(() => {
    const root = document.documentElement;
    const isDark = settings.theme === 'dark';

    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    const palette = ACCENT_PALETTES.find((p) => p.id === settings.accent) || ACCENT_PALETTES[0];
    const tokens = isDark ? palette.dark : palette.light;

    root.style.setProperty('--accent', tokens.accent);
    root.style.setProperty('--accent-hover', tokens.hover);
    root.style.setProperty('--accent-soft', tokens.soft);
    root.style.setProperty('--accent-ink', tokens.ink);
    root.style.setProperty('--accent-ring', tokens.ring);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#0F131A' : '#F8F9FB');
    }
  }, [settings.theme, settings.accent]);

  return [settings, setSettings] as const;
}
