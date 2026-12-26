import { CalendarDays, CheckSquare, Home, Plus, Settings, Sun, Moon } from 'lucide-react';
import type { TabId, ThemeMode } from '../types';

interface NavigationProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  onQuickAdd: () => void;
  pendingTodayCount: number;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: TabId; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'tasks', label: 'Tasks', icon: CheckSquare },
  { id: 'calendar', label: 'Calendar', icon: CalendarDays },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function BrandMark() {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
      <span
        className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--accent)] text-white shadow-[0_2px_8px_var(--accent-ring)]"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 20 20"
          className="h-4.5 w-4.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4.5 10.5L8.2 14.2L15.5 6" />
        </svg>
      </span>
      <span className="font-display text-[19px] font-semibold tracking-tight text-[#181E29] dark:text-[#F1F5F9]">
        TodoFlow
      </span>
    </span>
  );
}

export function MobileTopBar({
  theme,
  onToggleTheme,
}: {
  theme: ThemeMode;
  onToggleTheme: () => void;
}) {
  return (
    <header className="sticky top-0 z-30 flex h-[52px] items-center justify-between border-b border-[#E8ECF2]/80 bg-[#F8F9FB]/85 px-4 backdrop-blur-md lg:hidden dark:border-[#222938]/80 dark:bg-[#0F131A]/85">
      <BrandMark />
      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        className="flex h-11 w-11 items-center justify-center rounded-xl text-[#475467] transition-colors hover:bg-[#ECEFF5] active:scale-95 dark:text-[#CBD5E1] dark:hover:bg-[#1B2230]"
      >
        {theme === 'dark' ? (
          <Sun className="h-[19px] w-[19px]" aria-hidden="true" />
        ) : (
          <Moon className="h-[19px] w-[19px]" aria-hidden="true" />
        )}
      </button>
    </header>
  );
}

export function DesktopSidebar({
  activeTab,
  onTabChange,
  onQuickAdd,
  pendingTodayCount,
  theme,
  onToggleTheme,
}: NavigationProps) {
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-[#E6EAF1] bg-white px-4 py-6 lg:flex dark:border-[#222938] dark:bg-[#131822]">
      <div className="px-2">
        <BrandMark />
      </div>

      <button
        type="button"
        onClick={onQuickAdd}
        className="mt-7 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-[14px] font-medium text-white shadow-[0_4px_12px_var(--accent-ring)] transition-all hover:bg-[var(--accent-hover)] active:scale-[0.98]"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        <span>Quick add</span>
      </button>

      <nav className="mt-6 flex-1 space-y-1" aria-label="Main navigation">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onTabChange(id)}
              aria-current={active ? 'page' : undefined}
              className={`flex min-h-[44px] w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-[14px] font-medium transition-colors ${
                active
                  ? 'bg-[var(--accent-soft)] text-[var(--accent-ink)]'
                  : 'text-[#526074] hover:bg-[#F3F5F9] hover:text-[#181E29] dark:text-[#94A3B8] dark:hover:bg-[#1C2331] dark:hover:text-[#F1F5F9]'
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon className="h-[19px] w-[19px]" strokeWidth={active ? 2.2 : 1.85} aria-hidden="true" />
                <span>{label}</span>
              </span>
              {id === 'tasks' && pendingTodayCount > 0 && (
                <span className="text-[12px] tabular-nums opacity-80">
                  {pendingTodayCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-[#EDF0F5] pt-4 dark:border-[#222938]">
        <button
          type="button"
          onClick={onToggleTheme}
          className="flex min-h-[42px] w-full items-center gap-3 rounded-xl px-3.5 py-2 text-[13px] font-medium text-[#526074] transition-colors hover:bg-[#F3F5F9] hover:text-[#181E29] dark:text-[#94A3B8] dark:hover:bg-[#1C2331] dark:hover:text-[#F1F5F9]"
        >
          {theme === 'dark' ? (
            <>
              <Sun className="h-4 w-4" aria-hidden="true" />
              <span>Light theme</span>
            </>
          ) : (
            <>
              <Moon className="h-4 w-4" aria-hidden="true" />
              <span>Dark theme</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}

export function MobileBottomNav({
  activeTab,
  onTabChange,
}: {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="pb-safe fixed right-0 bottom-0 left-0 z-40 border-t border-[#E6EAF1]/90 bg-white/92 backdrop-blur-md lg:hidden dark:border-[#222938] dark:bg-[#131822]/92"
    >
      <div className="grid h-16 grid-cols-4 items-center">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onTabChange(id)}
              aria-current={active ? 'page' : undefined}
              className={`flex h-full min-h-[44px] flex-col items-center justify-center gap-1 transition-colors active:scale-95 ${
                active
                  ? 'text-[var(--accent)]'
                  : 'text-[#738094] hover:text-[#181E29] dark:text-[#7E8AA0] dark:hover:text-[#E2E8F0]'
              }`}
            >
              <Icon
                className="h-[21px] w-[21px]"
                strokeWidth={active ? 2.3 : 1.8}
                aria-hidden="true"
              />
              <span
                className={`text-[11px] leading-none tracking-tight ${
                  active ? 'font-semibold' : 'font-medium'
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export function FloatingAddButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Quick add task"
      className="fixed right-4 bottom-20 z-30 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent)] text-white shadow-[0_8px_22px_var(--accent-ring)] transition-all hover:bg-[var(--accent-hover)] active:scale-95 lg:right-8 lg:bottom-8"
    >
      <Plus className="h-6 w-6" strokeWidth={2.4} aria-hidden="true" />
    </button>
  );
}
