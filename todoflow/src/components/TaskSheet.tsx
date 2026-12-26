import { useEffect, useRef, useState } from 'react';
import { CalendarDays, Flag, Trash2, X } from 'lucide-react';
import { CATEGORIES, CATEGORY_META, PRIORITY_META, addDaysToDateString, getTodayString } from '../constants';
import type { Category, Priority, Task } from '../types';

export interface TaskFormPayload {
  title: string;
  description: string;
  date: string;
  priority: Priority;
  category: Category;
}

interface TaskSheetProps {
  isOpen: boolean;
  editingTask: Task | null;
  defaultDate: string;
  onClose: () => void;
  onSave: (payload: TaskFormPayload, taskId?: string) => void;
  onDelete?: (taskId: string) => void;
}

const PRIORITIES: Priority[] = ['low', 'medium', 'high'];

export function TaskSheet({
  isOpen,
  editingTask,
  defaultDate,
  onClose,
  onSave,
  onDelete,
}: TaskSheetProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(defaultDate);
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState<Category>('Personal');
  const [titleError, setTitleError] = useState('');
  const [dateError, setDateError] = useState('');
  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
      setDate(editingTask.date);
      setPriority(editingTask.priority);
      setCategory(editingTask.category);
    } else {
      setTitle('');
      setDescription('');
      setDate(defaultDate || getTodayString());
      setPriority('medium');
      setCategory('Personal');
    }
    setTitleError('');
    setDateError('');

    const timer = window.setTimeout(() => {
      titleInputRef.current?.focus();
    }, 60);

    return () => window.clearTimeout(timer);
  }, [isOpen, editingTask, defaultDate]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const today = getTodayString();
  const tomorrow = addDaysToDateString(today, 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    let hasError = false;

    if (!cleanTitle) {
      setTitleError('Please enter a task title.');
      hasError = true;
    } else if (cleanTitle.length > 120) {
      setTitleError('Keep the title under 120 characters.');
      hasError = true;
    } else {
      setTitleError('');
    }

    if (!date) {
      setDateError('Please choose a date.');
      hasError = true;
    } else {
      setDateError('');
    }

    if (hasError) {
      if (!cleanTitle) titleInputRef.current?.focus();
      return;
    }

    onSave(
      {
        title: cleanTitle,
        description: description.trim().slice(0, 500),
        date,
        priority,
        category,
      },
      editingTask?.id
    );
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0F131A]/45 backdrop-blur-[2px] sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-sheet-title"
    >
      <div
        className="animate-sheet-up flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:max-w-lg sm:rounded-3xl dark:bg-[#171C26]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile grab handle */}
        <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
          <div className="h-1.5 w-10 rounded-full bg-[#D8DEE8] dark:bg-[#313A4D]" />
        </div>

        {/* Sheet Header */}
        <div className="flex items-center justify-between border-b border-[#EDF0F5] px-5 py-3.5 sm:px-6 sm:py-4 dark:border-[#242C3D]">
          <h2
            id="task-sheet-title"
            className="font-display text-[19px] font-semibold text-[#181E29] dark:text-[#F1F5F9]"
          >
            {editingTask ? 'Edit task' : 'New task'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close task form"
            className="-mr-2 flex h-11 w-11 items-center justify-center rounded-xl text-[#647084] transition-colors hover:bg-[#F1F3F7] hover:text-[#181E29] dark:text-[#94A3B8] dark:hover:bg-[#1F2633] dark:hover:text-[#F1F5F9]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Form */}
        <form id="task-form" onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-5 py-4 sm:px-6 sm:py-5" noValidate>
          <div className="space-y-4">
            {/* Title */}
            <div>
              <label
                htmlFor="task-title-input"
                className="mb-1.5 block text-[13px] font-medium text-[#475467] dark:text-[#CBD5E1]"
              >
                Title
              </label>
              <input
                ref={titleInputRef}
                id="task-title-input"
                type="text"
                value={title}
                maxLength={125}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (titleError) setTitleError('');
                }}
                placeholder="What would you like to get done?"
                className={`w-full rounded-xl border bg-[#F8F9FB] px-3.5 py-3 text-[15px] text-[#181E29] placeholder:text-[#8E99AA] transition-colors dark:bg-[#11161F] dark:text-[#F1F5F9] dark:placeholder:text-[#5B667A] ${
                  titleError
                    ? 'border-[#D96B78] dark:border-[#C25C68]'
                    : 'border-[#E2E7F0] focus:border-[var(--accent)] focus:bg-white dark:border-[#2A3346] dark:focus:border-[var(--accent)] dark:focus:bg-[#131924]'
                }`}
              />
              {titleError && (
                <p className="mt-1.5 text-[12px] font-medium text-[#B43C4B] dark:text-[#F28E99]" role="alert">
                  {titleError}
                </p>
              )}
            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="task-desc-input"
                className="mb-1.5 block text-[13px] font-medium text-[#475467] dark:text-[#CBD5E1]"
              >
                Notes <span className="font-normal text-[#8E99AA] dark:text-[#6B778D]">(optional)</span>
              </label>
              <textarea
                id="task-desc-input"
                rows={2}
                value={description}
                maxLength={500}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add any helpful details..."
                className="w-full resize-none rounded-xl border border-[#E2E7F0] bg-[#F8F9FB] px-3.5 py-2.5 text-[14px] leading-relaxed text-[#181E29] placeholder:text-[#8E99AA] transition-colors focus:border-[var(--accent)] focus:bg-white dark:border-[#2A3346] dark:bg-[#11161F] dark:text-[#F1F5F9] dark:placeholder:text-[#5B667A] dark:focus:border-[var(--accent)] dark:focus:bg-[#131924]"
              />
            </div>

            {/* Date */}
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label
                  htmlFor="task-date-input"
                  className="text-[13px] font-medium text-[#475467] dark:text-[#CBD5E1]"
                >
                  Due date
                </label>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setDate(today);
                      if (dateError) setDateError('');
                    }}
                    className={`rounded-lg px-2.5 py-1 text-[12px] font-medium transition-colors ${
                      date === today
                        ? 'bg-[var(--accent-soft)] text-[var(--accent-ink)]'
                        : 'text-[#647084] hover:bg-[#F1F3F7] dark:text-[#94A3B8] dark:hover:bg-[#1F2633]'
                    }`}
                  >
                    Today
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDate(tomorrow);
                      if (dateError) setDateError('');
                    }}
                    className={`rounded-lg px-2.5 py-1 text-[12px] font-medium transition-colors ${
                      date === tomorrow
                        ? 'bg-[var(--accent-soft)] text-[var(--accent-ink)]'
                        : 'text-[#647084] hover:bg-[#F1F3F7] dark:text-[#94A3B8] dark:hover:bg-[#1F2633]'
                    }`}
                  >
                    Tomorrow
                  </button>
                </div>
              </div>
              <div className="relative">
                <CalendarDays
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7C8798]"
                  aria-hidden="true"
                />
                <input
                  id="task-date-input"
                  type="date"
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    if (dateError) setDateError('');
                  }}
                  className="w-full rounded-xl border border-[#E2E7F0] bg-[#F8F9FB] py-2.5 pr-3.5 pl-10 text-[14px] tabular-nums text-[#181E29] transition-colors focus:border-[var(--accent)] focus:bg-white dark:border-[#2A3346] dark:bg-[#11161F] dark:text-[#F1F5F9] dark:focus:border-[var(--accent)] dark:focus:bg-[#131924]"
                />
              </div>
              {dateError && (
                <p className="mt-1.5 text-[12px] font-medium text-[#B43C4B] dark:text-[#F28E99]" role="alert">
                  {dateError}
                </p>
              )}
            </div>

            {/* Category */}
            <div>
              <span className="mb-1.5 block text-[13px] font-medium text-[#475467] dark:text-[#CBD5E1]">
                Category
              </span>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {CATEGORIES.map((cat) => {
                  const meta = CATEGORY_META[cat];
                  const active = category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-[13px] font-medium transition-all active:scale-[0.98] whitespace-nowrap ${
                        active
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-ink)]'
                          : 'border-[#E2E7F0] bg-white text-[#475467] hover:border-[#CFD6E3] dark:border-[#2A3346] dark:bg-[#131924] dark:text-[#CBD5E1] dark:hover:border-[#3A4559]'
                      }`}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: meta.dotColor }}
                        aria-hidden="true"
                      />
                      <span>{meta.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Priority */}
            <div>
              <span className="mb-1.5 block text-[13px] font-medium text-[#475467] dark:text-[#CBD5E1]">
                Priority
              </span>
              <div className="grid grid-cols-3 gap-2">
                {PRIORITIES.map((prio) => {
                  const meta = PRIORITY_META[prio];
                  const active = priority === prio;
                  return (
                    <button
                      key={prio}
                      type="button"
                      onClick={() => setPriority(prio)}
                      className={`flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-[13px] font-medium transition-all active:scale-[0.98] whitespace-nowrap ${
                        active
                          ? meta.activeClass
                          : 'border-[#E2E7F0] bg-white text-[#475467] hover:border-[#CFD6E3] dark:border-[#2A3346] dark:bg-[#131924] dark:text-[#CBD5E1] dark:hover:border-[#3A4559]'
                      }`}
                    >
                      <Flag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{meta.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </form>

        {/* Pinned Footer Actions */}
        <div className="pb-safe flex items-center gap-2.5 border-t border-[#EDF0F5] bg-[#FAFBFC] px-5 py-3.5 sm:px-6 sm:py-4 dark:border-[#242C3D] dark:bg-[#131822]">
          {editingTask && onDelete && (
            <button
              type="button"
              onClick={() => {
                onDelete(editingTask.id);
                onClose();
              }}
              aria-label="Delete task"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F0CCD1] bg-white text-[#B43C4B] transition-colors hover:bg-[#FDEDEF] active:scale-95 dark:border-[#532E36] dark:bg-[#171C26] dark:text-[#F28E99] dark:hover:bg-[#361C22]"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="min-h-[48px] flex-1 rounded-xl border border-[#E2E7F0] bg-white px-4 py-2.5 text-[14px] font-medium text-[#475467] transition-colors hover:bg-[#F3F5F8] active:scale-[0.98] dark:border-[#2A3346] dark:bg-[#171C26] dark:text-[#CBD5E1] dark:hover:bg-[#1F2633]"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="task-form"
            className="min-h-[48px] flex-[1.5] rounded-xl bg-[var(--accent)] px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_4px_14px_var(--accent-ring)] transition-all hover:bg-[var(--accent-hover)] active:scale-[0.98]"
          >
            {editingTask ? 'Save changes' : 'Add task'}
          </button>
        </div>
      </div>
    </div>
  );
}
