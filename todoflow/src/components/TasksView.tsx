import { useMemo, useState } from 'react';
import { ArrowUpDown, Plus, Search, X } from 'lucide-react';
import { CATEGORIES, PRIORITY_META, getTodayString } from '../constants';
import type { AppSettings, Category, Task, TaskFilterTab } from '../types';
import { EmptyState } from './EmptyState';
import { TaskCard } from './TaskCard';

interface TasksViewProps {
  tasks: Task[];
  settings: AppSettings;
  activeTab: TaskFilterTab;
  onTabChange: (tab: TaskFilterTab) => void;
  onToggleTask: (id: string) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
  onAddTask: (date?: string) => void;
}

export function TasksView({
  tasks,
  settings,
  activeTab,
  onTabChange,
  onToggleTask,
  onEditTask,
  onDeleteTask,
  onAddTask,
}: TasksViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | Category>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortByPriority, setSortByPriority] = useState(false);

  const today = getTodayString();

  const counts = useMemo(() => {
    return {
      today: tasks.filter((t) => !t.completed && t.date <= today).length,
      upcoming: tasks.filter((t) => !t.completed && t.date > today).length,
      completed: tasks.filter((t) => t.completed).length,
    };
  }, [tasks, today]);

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return tasks
      .filter((task) => {
        if (activeTab === 'today') {
          if (task.completed || task.date > today) return false;
        } else if (activeTab === 'upcoming') {
          if (task.completed || task.date <= today) return false;
        } else if (!task.completed) {
          return false;
        }

        if (selectedCategory !== 'All' && task.category !== selectedCategory) {
          return false;
        }

        if (query) {
          const matchesTitle = task.title.toLowerCase().includes(query);
          const matchesDesc = task.description.toLowerCase().includes(query);
          const matchesCat = task.category.toLowerCase().includes(query);
          if (!matchesTitle && !matchesDesc && !matchesCat) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortByPriority) {
          const pDiff = PRIORITY_META[b.priority].rank - PRIORITY_META[a.priority].rank;
          if (pDiff !== 0) return pDiff;
        }
        if (activeTab === 'completed') {
          return (b.completedAt || b.createdAt).localeCompare(a.completedAt || a.createdAt);
        }
        const dateDiff = a.date.localeCompare(b.date);
        if (dateDiff !== 0) return dateDiff;
        return PRIORITY_META[b.priority].rank - PRIORITY_META[a.priority].rank;
      });
  }, [tasks, activeTab, selectedCategory, searchQuery, sortByPriority, today]);

  const tabs: { id: TaskFilterTab; label: string; count: number }[] = [
    { id: 'today', label: 'Today', count: counts.today },
    { id: 'upcoming', label: 'Upcoming', count: counts.upcoming },
    { id: 'completed', label: 'Completed', count: counts.completed },
  ];

  const isFiltering = searchQuery.trim().length > 0 || selectedCategory !== 'All';

  return (
    <div className="animate-view-in space-y-5">
      {/* Header */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-[28px] font-semibold tracking-tight text-[#181E29] sm:text-[32px] dark:text-[#F1F5F9]">
            Tasks
          </h1>
          <p className="mt-1 text-[14px] text-[#647084] dark:text-[#94A3B8]">
            Organize today, plan ahead, and review what you finished.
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

      {/* Primary Segmented Control: Today / Upcoming / Completed */}
      <div
        role="tablist"
        aria-label="Task views"
        className="grid grid-cols-3 gap-1 rounded-2xl bg-[#EEF1F6] p-1 dark:bg-[#191F2B]"
      >
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onTabChange(tab.id)}
              className={`flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-[13px] font-medium whitespace-nowrap transition-all sm:text-[14px] ${
                active
                  ? 'bg-white text-[#181E29] shadow-[0_1px_3px_rgba(15,23,42,0.08)] dark:bg-[#252E3F] dark:text-[#F1F5F9]'
                  : 'text-[#647084] hover:text-[#181E29] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[12px] tabular-nums ${
                  active
                    ? 'text-[var(--accent-ink)]'
                    : 'text-[#8C96A8] dark:text-[#6B778D]'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search + Sort Row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8A95A6]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tasks..."
            aria-label="Search tasks"
            className="w-full rounded-xl border border-[#E6EAF1] bg-white py-2.5 pr-10 pl-10 text-[14px] text-[#181E29] placeholder:text-[#8E99AA] transition-colors focus:border-[var(--accent)] dark:border-[#262E3E] dark:bg-[#171C26] dark:text-[#F1F5F9] dark:placeholder:text-[#5B667A] dark:focus:border-[var(--accent)]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-1.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[#8A95A6] hover:bg-[#F1F3F7] hover:text-[#181E29] dark:hover:bg-[#1F2633] dark:hover:text-[#F1F5F9]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setSortByPriority((prev) => !prev)}
          aria-pressed={sortByPriority}
          className={`inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-xl border px-3.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors ${
            sortByPriority
              ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-ink)]'
              : 'border-[#E6EAF1] bg-white text-[#475467] hover:bg-[#F3F5F8] dark:border-[#262E3E] dark:bg-[#171C26] dark:text-[#CBD5E1] dark:hover:bg-[#1F2633]'
          }`}
        >
          <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{sortByPriority ? 'Sorted by priority' : 'Sort by priority'}</span>
        </button>
      </div>

      {/* Category Filter Buttons */}
      <div className="-mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-1">
        {(['All', ...CATEGORIES] as const).map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[38px] shrink-0 rounded-xl border px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors ${
                active
                  ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                  : 'border-[#E6EAF1] bg-white text-[#475467] hover:border-[#CFD6E3] dark:border-[#262E3E] dark:bg-[#171C26] dark:text-[#CBD5E1] dark:hover:border-[#3A4559]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Task List */}
      {filteredTasks.length === 0 ? (
        isFiltering ? (
          <EmptyState
            variant="search"
            title="No matching tasks"
            description="Try a different keyword or clear your category filter to see more tasks."
            actionLabel="Clear filters"
            onAction={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
          />
        ) : activeTab === 'today' ? (
          <EmptyState
            variant="today"
            title="You're all caught up for today"
            description="No pending tasks due today or overdue. Add one whenever something comes up."
            actionLabel="Add a task"
            onAction={() => onAddTask(today)}
          />
        ) : activeTab === 'upcoming' ? (
          <EmptyState
            variant="upcoming"
            title="No upcoming tasks"
            description="Schedule tasks for future dates to stay ahead without crowding today."
            actionLabel="Schedule a task"
            onAction={() => onAddTask(today)}
          />
        ) : (
          <EmptyState
            variant="completed"
            title="No completed tasks yet"
            description="Check off a task from your list and it will appear right here."
          />
        )
      ) : (
        <div className="space-y-2.5">
          {filteredTasks.map((task) => (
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
      )}
    </div>
  );
}
