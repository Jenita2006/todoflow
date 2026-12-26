import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import {
  CATEGORY_META,
  formatLongDate,
  getTodayString,
  parseLocalDate,
  toLocalDateString,
} from '../constants';
import type { AppSettings, Task } from '../types';
import { EmptyState } from './EmptyState';
import { TaskCard } from './TaskCard';

interface CalendarViewProps {
  tasks: Task[];
  settings: AppSettings;
  onToggleTask: (id: string) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
  onAddTask: (date: string) => void;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function CalendarView({
  tasks,
  settings,
  onToggleTask,
  onEditTask,
  onDeleteTask,
  onAddTask,
}: CalendarViewProps) {
  const today = getTodayString();
  const initialDate = parseLocalDate(today);

  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());
  const [selectedDate, setSelectedDate] = useState(today);

  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString(undefined, {
    month: 'long',
    year: 'numeric',
  });

  // Index tasks by date string
  const tasksByDate = useMemo(() => {
    const map = new Map<string, Task[]>();
    for (const task of tasks) {
      const list = map.get(task.date) || [];
      list.push(task);
      map.set(task.date, list);
    }
    return map;
  }, [tasks]);

  // Build calendar grid cells (leading blanks + days of month)
  const cells = useMemo(() => {
    const firstOfMonth = new Date(viewYear, viewMonth, 1);
    const startDayOfWeek = firstOfMonth.getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    const result: ({ dateStr: string; day: number } | null)[] = [];
    for (let i = 0; i < startDayOfWeek; i++) {
      result.push(null);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = toLocalDateString(new Date(viewYear, viewMonth, day));
      result.push({ dateStr, day });
    }
    while (result.length % 7 !== 0) {
      result.push(null);
    }
    return result;
  }, [viewYear, viewMonth]);

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const jumpToToday = () => {
    const now = new Date();
    setViewYear(now.getFullYear());
    setViewMonth(now.getMonth());
    setSelectedDate(today);
  };

  const selectedDayTasks = useMemo(() => {
    const list = tasksByDate.get(selectedDate) || [];
    return [...list].sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      return a.createdAt.localeCompare(b.createdAt);
    });
  }, [tasksByDate, selectedDate]);

  const isViewingCurrentMonth =
    viewYear === initialDate.getFullYear() && viewMonth === initialDate.getMonth();

  return (
    <div className="animate-view-in space-y-5">
      {/* Header */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[28px] font-semibold tracking-tight text-[#181E29] sm:text-[32px] dark:text-[#F1F5F9]">
            Calendar
          </h1>
          <p className="mt-1 text-[14px] text-[#647084] dark:text-[#94A3B8]">
            See your schedule at a glance and tap any date to view its tasks.
          </p>
        </div>

        <button
          type="button"
          onClick={jumpToToday}
          disabled={isViewingCurrentMonth && selectedDate === today}
          className="min-h-[40px] shrink-0 rounded-xl border border-[#E6EAF1] bg-white px-3.5 py-2 text-[13px] font-medium text-[#334155] transition-colors hover:bg-[#F3F5F8] disabled:cursor-default disabled:opacity-45 dark:border-[#262E3E] dark:bg-[#171C26] dark:text-[#CBD5E1] dark:hover:bg-[#1F2633]"
        >
          Today
        </button>
      </div>

      {/* Calendar + Day Details Split on Desktop */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Monthly Calendar Card */}
        <section
          aria-label="Monthly calendar"
          className="rounded-3xl border border-[#E6EAF1] bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)] sm:p-6 lg:col-span-7 dark:border-[#262E3E] dark:bg-[#171C26]"
        >
          {/* Month Controls */}
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 className="font-display text-[19px] font-semibold text-[#181E29] dark:text-[#F1F5F9]">
              {monthLabel}
            </h2>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={goPrevMonth}
                aria-label="Previous month"
                className="flex h-10 w-10 items-center justify-center rounded-xl text-[#475467] transition-colors hover:bg-[#F1F3F7] active:scale-95 dark:text-[#CBD5E1] dark:hover:bg-[#1F2633]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNextMonth}
                aria-label="Next month"
                className="flex h-10 w-10 items-center justify-center rounded-xl text-[#475467] transition-colors hover:bg-[#F1F3F7] active:scale-95 dark:text-[#CBD5E1] dark:hover:bg-[#1F2633]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Weekday Labels */}
          <div className="mb-1 grid grid-cols-7 text-center">
            {WEEKDAYS.map((dayName) => (
              <div
                key={dayName}
                className="py-1.5 text-[12px] font-medium text-[#7C8798] dark:text-[#6B778D]"
              >
                {dayName}
              </div>
            ))}
          </div>

          {/* Day Cells */}
          <div className="grid grid-cols-7 gap-1">
            {cells.map((cell, idx) => {
              if (!cell) {
                return <div key={`empty-${idx}`} className="aspect-square" />;
              }

              const dayTasks = tasksByDate.get(cell.dateStr) || [];
              const isSelected = cell.dateStr === selectedDate;
              const isToday = cell.dateStr === today;
              const visibleDots = dayTasks.slice(0, 3);
              const pendingCount = dayTasks.filter((t) => !t.completed).length;

              return (
                <button
                  key={cell.dateStr}
                  type="button"
                  onClick={() => setSelectedDate(cell.dateStr)}
                  aria-label={`${formatLongDate(cell.dateStr)}, ${dayTasks.length} ${dayTasks.length === 1 ? 'task' : 'tasks'}`}
                  aria-pressed={isSelected}
                  className={`relative flex aspect-square min-h-[44px] flex-col items-center justify-center rounded-2xl transition-all active:scale-95 ${
                    isSelected
                      ? 'bg-[var(--accent)] text-white shadow-[0_3px_10px_var(--accent-ring)]'
                      : isToday
                        ? 'bg-[var(--accent-soft)] text-[var(--accent-ink)]'
                        : 'text-[#181E29] hover:bg-[#F3F5F8] dark:text-[#E2E8F0] dark:hover:bg-[#1F2633]'
                  }`}
                >
                  <span
                    className={`text-[14px] tabular-nums ${
                      isSelected || isToday ? 'font-semibold' : 'font-medium'
                    }`}
                  >
                    {cell.day}
                  </span>

                  {/* Subtle task indicator dots */}
                  {visibleDots.length > 0 && (
                    <span className="mt-1 flex items-center gap-0.5" aria-hidden="true">
                      {visibleDots.map((t) => (
                        <span
                          key={t.id}
                          className="h-1.5 w-1.5 rounded-full"
                          style={{
                            backgroundColor: isSelected
                              ? t.completed
                                ? 'rgba(255,255,255,0.45)'
                                : '#FFFFFF'
                              : t.completed
                                ? '#CBD5E1'
                                : CATEGORY_META[t.category].dotColor,
                          }}
                        />
                      ))}
                    </span>
                  )}

                  {pendingCount > 3 && !isSelected && (
                    <span className="sr-only">{pendingCount} pending tasks</span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Selected Date Tasks Panel */}
        <section
          aria-label="Tasks for selected date"
          className="space-y-3 lg:col-span-5"
        >
          <div className="flex items-center justify-between gap-3 px-1">
            <div className="min-w-0">
              <h2 className="font-display truncate text-[18px] font-semibold text-[#181E29] dark:text-[#F1F5F9]">
                {selectedDate === today ? 'Today' : formatLongDate(selectedDate)}
              </h2>
              <p className="text-[12px] tabular-nums text-[#647084] dark:text-[#94A3B8]">
                {selectedDayTasks.length}{' '}
                {selectedDayTasks.length === 1 ? 'task scheduled' : 'tasks scheduled'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onAddTask(selectedDate)}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl bg-[var(--accent-soft)] px-3.5 py-2 text-[13px] font-medium text-[var(--accent-ink)] transition-opacity hover:opacity-85 active:scale-[0.98]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add</span>
            </button>
          </div>

          {selectedDayTasks.length === 0 ? (
            <EmptyState
              variant="calendar"
              title="No tasks on this date"
              description="Your schedule is open here. Tap below to add a task for this day."
              actionLabel="Add task"
              onAction={() => onAddTask(selectedDate)}
            />
          ) : (
            <div className="space-y-2.5">
              {selectedDayTasks.map((task) => (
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
    </div>
  );
}
