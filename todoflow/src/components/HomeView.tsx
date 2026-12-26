import { ArrowRight, Plus } from 'lucide-react';
import {
  CATEGORIES,
  CATEGORY_META,
  PRIORITY_META,
  formatLongDate,
  formatShortDate,
  getGreeting,
  getTodayString,
} from '../constants';
import type { AppSettings, Task } from '../types';
import { EmptyState } from './EmptyState';
import { ProgressRing } from './ProgressRing';
import { TaskCard } from './TaskCard';

interface HomeViewProps {
  tasks: Task[];
  settings: AppSettings;
  onToggleTask: (id: string) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
  onAddTask: (date?: string) => void;
  onNavigateTasks: (filter: 'today' | 'upcoming' | 'completed') => void;
}

export function HomeView({
  tasks,
  settings,
  onToggleTask,
  onEditTask,
  onDeleteTask,
  onAddTask,
  onNavigateTasks,
}: HomeViewProps) {
  const today = getTodayString();
  const greeting = getGreeting();
  const trimmedName = settings.displayName.trim();
  const welcomeText = trimmedName ? `${greeting}, ${trimmedName}` : greeting;

  // Today's tasks + any incomplete overdue tasks so nothing slips through
  const overdueTasks = tasks
    .filter((t) => !t.completed && t.date < today)
    .sort((a, b) => a.date.localeCompare(b.date));

  const todayOnlyTasks = tasks.filter((t) => t.date === today);
  const todayCompleted = todayOnlyTasks.filter((t) => t.completed).length;
  const todayPending = todayOnlyTasks.filter((t) => !t.completed).length;
  const todayTotal = todayOnlyTasks.length;
  const progressPercent = todayTotal === 0 ? 0 : (todayCompleted / todayTotal) * 100;

  const totalCompletedAll = tasks.filter((t) => t.completed).length;
  const totalPendingAll = tasks.filter((t) => !t.completed).length;

  const displayedTodayTasks = [...todayOnlyTasks].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    const pDiff = PRIORITY_META[b.priority].rank - PRIORITY_META[a.priority].rank;
    if (pDiff !== 0) return pDiff;
    return a.createdAt.localeCompare(b.createdAt);
  });

  const upcomingPreview = tasks
    .filter((t) => !t.completed && t.date > today)
    .sort((a, b) => {
      const dDiff = a.date.localeCompare(b.date);
      if (dDiff !== 0) return dDiff;
      return PRIORITY_META[b.priority].rank - PRIORITY_META[a.priority].rank;
    })
    .slice(0, 3);

  const progressMessage =
    todayTotal === 0
      ? 'A quiet slate today. Add a task when ready.'
      : todayPending === 0
        ? 'All tasks for today are done. Nice work!'
        : todayCompleted === 0
          ? `${todayPending} ${todayPending === 1 ? 'task' : 'tasks'} waiting for today.`
          : `${todayCompleted} of ${todayTotal} done. ${todayPending} left to go.`;

  return (
    <div className="animate-view-in space-y-6">
      {/* Greeting Header */}
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-display text-[28px] font-semibold tracking-tight text-[#181E29] sm:text-[32px] dark:text-[#F1F5F9]">
            {welcomeText}
          </h1>
          <p className="mt-1 text-[14px] text-[#647084] dark:text-[#94A3B8]">
            {formatLongDate(today)}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onAddTask(today)}
          className="hidden min-h-[42px] shrink-0 items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-[14px] font-medium text-white shadow-[0_3px_10px_var(--accent-ring)] transition-all hover:bg-[var(--accent-hover)] active:scale-[0.98] lg:inline-flex"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add task</span>
        </button>
      </div>

      {/* Main Responsive Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Primary Column */}
        <div className="space-y-6 lg:col-span-8">
          {/* Daily Progress & Counts Card */}
          <section
            aria-label="Daily progress summary"
            className="rounded-3xl border border-[#E6EAF1] bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] sm:p-6 dark:border-[#262E3E] dark:bg-[#171C26]"
          >
            <div className="flex items-center gap-5">
              <ProgressRing percent={progressPercent} size={80} strokeWidth={7} />
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-[17px] font-semibold text-[#181E29] dark:text-[#F1F5F9]">
                  Today&apos;s progress
                </h2>
                <p className="mt-0.5 text-[13px] leading-relaxed text-[#647084] dark:text-[#94A3B8]">
                  {progressMessage}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#EFF2F7] pt-4 sm:grid-cols-3 dark:border-[#232B3B]">
              <button
                type="button"
                onClick={() => onNavigateTasks('completed')}
                className="flex flex-col items-start rounded-2xl bg-[#F8F9FB] px-4 py-3 text-left transition-colors hover:bg-[#F1F3F7] dark:bg-[#121721] dark:hover:bg-[#1A202E]"
              >
                <span className="font-display text-[22px] font-semibold leading-none tabular-nums text-[#181E29] dark:text-[#F1F5F9]">
                  {todayCompleted}
                </span>
                <span className="mt-1.5 text-[12px] text-[#647084] dark:text-[#94A3B8]">
                  Completed today
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateTasks('today')}
                className="flex flex-col items-start rounded-2xl bg-[#F8F9FB] px-4 py-3 text-left transition-colors hover:bg-[#F1F3F7] dark:bg-[#121721] dark:hover:bg-[#1A202E]"
              >
                <span className="font-display text-[22px] font-semibold leading-none tabular-nums text-[#181E29] dark:text-[#F1F5F9]">
                  {todayPending}
                </span>
                <span className="mt-1.5 text-[12px] text-[#647084] dark:text-[#94A3B8]">
                  Pending today
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateTasks('upcoming')}
                className="col-span-2 flex items-center justify-between rounded-2xl bg-[var(--accent-soft)] px-4 py-3 text-left transition-opacity hover:opacity-90 sm:col-span-1 sm:flex-col sm:items-start sm:justify-start"
              >
                <span className="font-display text-[22px] font-semibold leading-none tabular-nums text-[var(--accent-ink)]">
                  {totalPendingAll}
                </span>
                <span className="text-[12px] text-[var(--accent-ink)] opacity-85 sm:mt-1.5">
                  All pending · {totalCompletedAll} done
                </span>
              </button>
            </div>
          </section>

          {/* Overdue Section (only when present) */}
          {overdueTasks.length > 0 && (
            <section aria-label="Overdue tasks" className="space-y-2.5">
              <div className="flex items-center justify-between px-1">
                <h2 className="font-display text-[16px] font-semibold text-[#B43C4B] dark:text-[#F28E99]">
                  Overdue ({overdueTasks.length})
                </h2>
              </div>
              <div className="space-y-2.5">
                {overdueTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    highlightUrgent={settings.notifications.highlightUrgent}
                    onToggle={onToggleTask}
                    onEdit={onEditTask}
                    onDelete={onDeleteTask}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Today's Tasks */}
          <section aria-label="Today's tasks" className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <h2 className="font-display text-[18px] font-semibold text-[#181E29] dark:text-[#F1F5F9]">
                Today&apos;s tasks
              </h2>
              <button
                type="button"
                onClick={() => onNavigateTasks('today')}
                className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--accent-ink)] transition-opacity hover:opacity-80"
              >
                <span>View all</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {displayedTodayTasks.length === 0 ? (
              <EmptyState
                variant="today"
                title="Nothing scheduled for today"
                description="Enjoy the calm space, or add a small task to give your day some gentle momentum."
                actionLabel="Add a task"
                onAction={() => onAddTask(today)}
              />
            ) : (
              <div className="space-y-2.5">
                {displayedTodayTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    showDate={false}
                    highlightUrgent={settings.notifications.highlightUrgent}
                    onToggle={onToggleTask}
                    onEdit={onEditTask}
                    onDelete={onDeleteTask}
                  />
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Secondary Column: Category Overview + Upcoming Preview */}
        <aside className="space-y-5 lg:col-span-4">
          {/* Categories card */}
          <section
            aria-label="Active tasks by category"
            className="rounded-3xl border border-[#E6EAF1] bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] dark:border-[#262E3E] dark:bg-[#171C26]"
          >
            <h2 className="font-display text-[16px] font-semibold text-[#181E29] dark:text-[#F1F5F9]">
              By category
            </h2>
            <div className="mt-4 space-y-3.5">
              {CATEGORIES.map((category) => {
                const meta = CATEGORY_META[category];
                const catTasks = tasks.filter((t) => t.category === category);
                const catPending = catTasks.filter((t) => !t.completed).length;
                const catTotal = catTasks.length;
                const fill = catTotal === 0 ? 0 : (catPending / Math.max(totalPendingAll, 1)) * 100;

                return (
                  <div key={category} className="space-y-1.5">
                    <div className="flex items-center justify-between text-[13px]">
                      <span className="font-medium text-[#334155] dark:text-[#CBD5E1]">
                        {meta.label}
                      </span>
                      <span className="tabular-nums text-[#647084] dark:text-[#94A3B8]">
                        {catPending} open
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F1F3F7] dark:bg-[#232B3B]">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${catPending === 0 ? 0 : Math.max(fill, 8)}%`,
                          backgroundColor: meta.barColor,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Upcoming Preview */}
          <section
            aria-label="Upcoming tasks preview"
            className="rounded-3xl border border-[#E6EAF1] bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] dark:border-[#262E3E] dark:bg-[#171C26]"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[16px] font-semibold text-[#181E29] dark:text-[#F1F5F9]">
                Coming up
              </h2>
              <button
                type="button"
                onClick={() => onNavigateTasks('upcoming')}
                className="text-[12px] font-medium text-[var(--accent-ink)] hover:opacity-80"
              >
                See all
              </button>
            </div>

            {upcomingPreview.length === 0 ? (
              <p className="mt-3 text-[13px] text-[#647084] dark:text-[#94A3B8]">
                No upcoming tasks scheduled yet.
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-[#F0F3F8] dark:divide-[#222A3A]">
                {upcomingPreview.map((task) => {
                  const cat = CATEGORY_META[task.category];
                  return (
                    <li key={task.id}>
                      <button
                        type="button"
                        onClick={() => onEditTask(task)}
                        className="flex w-full items-start justify-between gap-3 py-2.5 text-left transition-opacity hover:opacity-80"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-[14px] font-medium text-[#181E29] dark:text-[#F1F5F9]">
                            {task.title}
                          </p>
                          <p className="mt-0.5 text-[12px] text-[#647084] dark:text-[#94A3B8]">
                            <span className={`${cat.textLight} ${cat.textDark}`}>{cat.label}</span>
                            <span aria-hidden="true"> · </span>
                            <span className="tabular-nums">{formatShortDate(task.date)}</span>
                          </p>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
