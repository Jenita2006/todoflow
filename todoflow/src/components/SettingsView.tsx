import { useState } from 'react';
import { Bell, Check, Moon, RotateCcw, Sun, Trash2 } from 'lucide-react';
import { ACCENT_PALETTES } from '../constants';
import type { AccentId, AppSettings, ThemeMode } from '../types';

interface SettingsViewProps {
  settings: AppSettings;
  completedCount: number;
  onUpdateSettings: (updater: (prev: AppSettings) => AppSettings) => void;
  onClearCompleted: () => void;
  onResetSampleTasks: () => void;
}

export function SettingsView({
  settings,
  completedCount,
  onUpdateSettings,
  onClearCompleted,
  onResetSampleTasks,
}: SettingsViewProps) {
  const [confirmClearCompleted, setConfirmClearCompleted] = useState(false);
  const [confirmResetSamples, setConfirmResetSamples] = useState(false);
  const [notificationStatus, setNotificationStatus] = useState<string>(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      return 'Browser alerts are unavailable in this view. Your preference is saved locally.';
    }
    if (Notification.permission === 'granted') {
      return 'Browser alerts are allowed.';
    }
    if (Notification.permission === 'denied') {
      return 'Browser alerts are blocked in browser settings.';
    }
    return '';
  });

  const setTheme = (theme: ThemeMode) => {
    onUpdateSettings((prev) => ({ ...prev, theme }));
  };

  const setAccent = (accent: AccentId) => {
    onUpdateSettings((prev) => ({ ...prev, accent }));
  };

  const requestBrowserPermission = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setNotificationStatus('Browser alerts are unavailable in this view.');
      return;
    }
    try {
      const result = await Notification.requestPermission();
      if (result === 'granted') {
        setNotificationStatus('Browser alerts are enabled.');
      } else if (result === 'denied') {
        setNotificationStatus('Browser alerts were blocked. You can change this in browser settings.');
      } else {
        setNotificationStatus('Permission prompt was dismissed.');
      }
    } catch {
      setNotificationStatus('Could not request alert permission here.');
    }
  };

  return (
    <div className="animate-view-in max-w-2xl space-y-6">
      <div>
        <h1 className="font-display text-[28px] font-semibold tracking-tight text-[#181E29] sm:text-[32px] dark:text-[#F1F5F9]">
          Settings
        </h1>
        <p className="mt-1 text-[14px] text-[#647084] dark:text-[#94A3B8]">
          Make TodoFlow feel calm and tailored to you.
        </p>
      </div>

      {/* Greeting Name */}
      <section className="rounded-3xl border border-[#E6EAF1] bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] sm:p-6 dark:border-[#262E3E] dark:bg-[#171C26]">
        <h2 className="font-display text-[17px] font-semibold text-[#181E29] dark:text-[#F1F5F9]">
          Personal greeting
        </h2>
        <p className="mt-0.5 text-[13px] text-[#647084] dark:text-[#94A3B8]">
          Add your name to personalize the welcome message on Home.
        </p>
        <div className="mt-4">
          <label htmlFor="display-name-input" className="sr-only">
            Your name
          </label>
          <input
            id="display-name-input"
            type="text"
            maxLength={40}
            value={settings.displayName}
            onChange={(e) =>
              onUpdateSettings((prev) => ({
                ...prev,
                displayName: e.target.value,
              }))
            }
            placeholder="Your first name (optional)"
            className="w-full rounded-xl border border-[#E2E7F0] bg-[#F8F9FB] px-3.5 py-2.5 text-[14px] text-[#181E29] placeholder:text-[#8E99AA] transition-colors focus:border-[var(--accent)] focus:bg-white sm:max-w-xs dark:border-[#2A3346] dark:bg-[#11161F] dark:text-[#F1F5F9] dark:placeholder:text-[#5B667A] dark:focus:border-[var(--accent)] dark:focus:bg-[#131924]"
          />
        </div>
      </section>

      {/* Theme & Accent Colors */}
      <section className="space-y-6 rounded-3xl border border-[#E6EAF1] bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] sm:p-6 dark:border-[#262E3E] dark:bg-[#171C26]">
        {/* Light / Dark */}
        <div>
          <h2 className="font-display text-[17px] font-semibold text-[#181E29] dark:text-[#F1F5F9]">
            Appearance
          </h2>
          <p className="mt-0.5 text-[13px] text-[#647084] dark:text-[#94A3B8]">
            Choose between a bright daylight canvas or a soft dark theme.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:max-w-sm">
            <button
              type="button"
              onClick={() => setTheme('light')}
              aria-pressed={settings.theme === 'light'}
              className={`flex min-h-[48px] items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-[14px] font-medium transition-all ${
                settings.theme === 'light'
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-ink)]'
                  : 'border-[#E2E7F0] bg-[#F8F9FB] text-[#475467] hover:border-[#CFD6E3] dark:border-[#2A3346] dark:bg-[#121721] dark:text-[#CBD5E1] dark:hover:border-[#3A4559]'
              }`}
            >
              <Sun className="h-4 w-4" aria-hidden="true" />
              <span>Light</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme('dark')}
              aria-pressed={settings.theme === 'dark'}
              className={`flex min-h-[48px] items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-[14px] font-medium transition-all ${
                settings.theme === 'dark'
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-ink)]'
                  : 'border-[#E2E7F0] bg-[#F8F9FB] text-[#475467] hover:border-[#CFD6E3] dark:border-[#2A3346] dark:bg-[#121721] dark:text-[#CBD5E1] dark:hover:border-[#3A4559]'
              }`}
            >
              <Moon className="h-4 w-4" aria-hidden="true" />
              <span>Dark</span>
            </button>
          </div>
        </div>

        {/* Accent Color Swatches */}
        <div className="border-t border-[#EFF2F7] pt-5 dark:border-[#232B3B]">
          <h3 className="font-display text-[15px] font-semibold text-[#181E29] dark:text-[#F1F5F9]">
            Accent color
          </h3>
          <p className="mt-0.5 text-[13px] text-[#647084] dark:text-[#94A3B8]">
            Customize buttons, checkboxes, and highlights with soft pastel tones.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {ACCENT_PALETTES.map((palette) => {
              const selected = settings.accent === palette.id;
              return (
                <button
                  key={palette.id}
                  type="button"
                  onClick={() => setAccent(palette.id)}
                  aria-label={`${palette.label} accent color`}
                  aria-pressed={selected}
                  className={`flex min-h-[44px] items-center gap-2.5 rounded-xl border px-3.5 py-2 text-[13px] font-medium transition-all active:scale-95 ${
                    selected
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-ink)]'
                      : 'border-[#E2E7F0] bg-white text-[#475467] hover:border-[#CFD6E3] dark:border-[#2A3346] dark:bg-[#121721] dark:text-[#CBD5E1] dark:hover:border-[#3A4559]'
                  }`}
                >
                  <span
                    className="flex h-5 w-5 items-center justify-center rounded-full text-white"
                    style={{ backgroundColor: palette.swatch }}
                    aria-hidden="true"
                  >
                    {selected && <Check className="h-3 w-3" strokeWidth={3} />}
                  </span>
                  <span>{palette.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Notification Settings */}
      <section className="rounded-3xl border border-[#E6EAF1] bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] sm:p-6 dark:border-[#262E3E] dark:bg-[#171C26]">
        <h2 className="font-display text-[17px] font-semibold text-[#181E29] dark:text-[#F1F5F9]">
          Reminders
        </h2>
        <p className="mt-0.5 text-[13px] text-[#647084] dark:text-[#94A3B8]">
          Set gentle reminder preferences for your daily plan.
        </p>

        <div className="mt-4 divide-y divide-[#EFF2F7] dark:divide-[#232B3B]">
          {/* Daily reminder toggle */}
          <div className="flex items-center justify-between gap-4 py-3.5">
            <div>
              <p className="text-[14px] font-medium text-[#181E29] dark:text-[#F1F5F9]">
                Daily task reminder
              </p>
              <p className="text-[12px] text-[#647084] dark:text-[#94A3B8]">
                Remember to review your tasks each morning.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.notifications.dailyReminder}
              aria-label="Toggle daily task reminder"
              onClick={() =>
                onUpdateSettings((prev) => ({
                  ...prev,
                  notifications: {
                    ...prev.notifications,
                    dailyReminder: !prev.notifications.dailyReminder,
                  },
                }))
              }
              className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                settings.notifications.dailyReminder
                  ? 'bg-[var(--accent)]'
                  : 'bg-[#D5DCE6] dark:bg-[#333D52]'
              }`}
            >
              <span
                className={`absolute top-1 left-1 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                  settings.notifications.dailyReminder ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Reminder time */}
          {settings.notifications.dailyReminder && (
            <div className="flex items-center justify-between gap-4 py-3.5">
              <label
                htmlFor="reminder-time-input"
                className="text-[14px] font-medium text-[#181E29] dark:text-[#F1F5F9]"
              >
                Preferred time
              </label>
              <input
                id="reminder-time-input"
                type="time"
                value={settings.notifications.reminderTime}
                onChange={(e) =>
                  onUpdateSettings((prev) => ({
                    ...prev,
                    notifications: {
                      ...prev.notifications,
                      reminderTime: e.target.value,
                    },
                  }))
                }
                className="rounded-xl border border-[#E2E7F0] bg-[#F8F9FB] px-3 py-1.5 text-[14px] tabular-nums text-[#181E29] dark:border-[#2A3346] dark:bg-[#11161F] dark:text-[#F1F5F9]"
              />
            </div>
          )}

          {/* Highlight urgent toggle */}
          <div className="flex items-center justify-between gap-4 py-3.5">
            <div>
              <p className="text-[14px] font-medium text-[#181E29] dark:text-[#F1F5F9]">
                Highlight overdue &amp; high-priority
              </p>
              <p className="text-[12px] text-[#647084] dark:text-[#94A3B8]">
                Add a subtle rose border around urgent tasks.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.notifications.highlightUrgent}
              aria-label="Toggle urgent task highlight"
              onClick={() =>
                onUpdateSettings((prev) => ({
                  ...prev,
                  notifications: {
                    ...prev.notifications,
                    highlightUrgent: !prev.notifications.highlightUrgent,
                  },
                }))
              }
              className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                settings.notifications.highlightUrgent
                  ? 'bg-[var(--accent)]'
                  : 'bg-[#D5DCE6] dark:bg-[#333D52]'
              }`}
            >
              <span
                className={`absolute top-1 left-1 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                  settings.notifications.highlightUrgent ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-col items-start gap-2 border-t border-[#EFF2F7] pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#232B3B]">
          <button
            type="button"
            onClick={requestBrowserPermission}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#E2E7F0] bg-[#F8F9FB] px-4 py-2 text-[13px] font-medium text-[#334155] transition-colors hover:bg-[#EFF2F6] dark:border-[#2A3346] dark:bg-[#121721] dark:text-[#CBD5E1] dark:hover:bg-[#1F2633]"
          >
            <Bell className="h-4 w-4" aria-hidden="true" />
            <span>Enable browser alerts</span>
          </button>
          {notificationStatus && (
            <p className="text-[12px] text-[#647084] dark:text-[#94A3B8]">{notificationStatus}</p>
          )}
        </div>
      </section>

      {/* Data Controls */}
      <section className="rounded-3xl border border-[#E6EAF1] bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] sm:p-6 dark:border-[#262E3E] dark:bg-[#171C26]">
        <h2 className="font-display text-[17px] font-semibold text-[#181E29] dark:text-[#F1F5F9]">
          Data
        </h2>
        <p className="mt-0.5 text-[13px] text-[#647084] dark:text-[#94A3B8]">
          Your tasks and preferences are saved automatically in this browser.
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          {!confirmClearCompleted ? (
            <button
              type="button"
              disabled={completedCount === 0}
              onClick={() => setConfirmClearCompleted(true)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#E2E7F0] bg-white px-4 py-2 text-[13px] font-medium text-[#475467] transition-colors hover:bg-[#F3F5F8] disabled:cursor-not-allowed disabled:opacity-45 dark:border-[#2A3346] dark:bg-[#121721] dark:text-[#CBD5E1] dark:hover:bg-[#1F2633]"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span>Clear completed ({completedCount})</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onClearCompleted();
                  setConfirmClearCompleted(false);
                }}
                className="min-h-[42px] rounded-xl bg-[#B43C4B] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#9E3240]"
              >
                Confirm clear ({completedCount})
              </button>
              <button
                type="button"
                onClick={() => setConfirmClearCompleted(false)}
                className="min-h-[42px] rounded-xl border border-[#E2E7F0] px-3.5 py-2 text-[13px] font-medium text-[#475467] dark:border-[#2A3346] dark:text-[#CBD5E1]"
              >
                Cancel
              </button>
            </div>
          )}

          {!confirmResetSamples ? (
            <button
              type="button"
              onClick={() => setConfirmResetSamples(true)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#E2E7F0] bg-white px-4 py-2 text-[13px] font-medium text-[#475467] transition-colors hover:bg-[#F3F5F8] dark:border-[#2A3346] dark:bg-[#121721] dark:text-[#CBD5E1] dark:hover:bg-[#1F2633]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Restore starter tasks</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetSampleTasks();
                  setConfirmResetSamples(false);
                }}
                className="min-h-[42px] rounded-xl bg-[var(--accent)] px-4 py-2 text-[13px] font-medium text-white hover:bg-[var(--accent-hover)]"
              >
                Replace with starter tasks
              </button>
              <button
                type="button"
                onClick={() => setConfirmResetSamples(false)}
                className="min-h-[42px] rounded-xl border border-[#E2E7F0] px-3.5 py-2 text-[13px] font-medium text-[#475467] dark:border-[#2A3346] dark:text-[#CBD5E1]"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
