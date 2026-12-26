import { AlertCircle, Flag, Pencil, Trash2 } from 'lucide-react';
import { CATEGORY_META, PRIORITY_META, formatShortDate, getTodayString } from '../constants';
import type { Task } from '../types';
import { TaskCheckbox } from './TaskCheckbox';

interface TaskCardProps {
  task: Task;
  highlightUrgent?: boolean;
  showDate?: boolean;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export function TaskCard({
  task,
  highlightUrgent = true,
  showDate = true,
  onToggle,
  onEdit,
  onDelete,
}: TaskCardProps) {
  const categoryMeta = CATEGORY_META[task.category];
  const priorityMeta = PRIORITY_META[task.priority];
  const today = getTodayString();
  const isOverdue = !task.completed && task.date < today;
  const isHighUrgent = highlightUrgent && !task.completed && (task.priority === 'high' || isOverdue);

  return (
    <article
      className={`group flex items-start gap-1 rounded-2xl border bg-white px-4 py-3.5 transition-all duration-200 dark:bg-[#171C26] ${
        task.completed
          ? 'border-[#ECEFF4] opacity-75 dark:border-[#212836]'
          : isHighUrgent
            ? 'border-[#E9CFD4] shadow-[0_1px_3px_rgba(15,23,42,0.03)] hover:border-[#DFB8C0] dark:border-[#492C33] dark:hover:border-[#5D3741]'
            : 'border-[#E6EAF1] shadow-[0_1px_3px_rgba(15,23,42,0.03)] hover:border-[#D4DCE8] dark:border-[#262E3E] dark:hover:border-[#364155]'
      }`}
    >
      <TaskCheckbox
        checked={task.completed}
        label={task.title}
        onToggle={() => onToggle(task.id)}
      />

      <button
        type="button"
        onClick={() => onEdit(task)}
        className="min-w-0 flex-1 py-1.5 text-left"
      >
        <p
          className={`text-[15px] font-medium leading-snug transition-colors ${
            task.completed
              ? 'text-[#7C8798] line-through decoration-[#A6B0BF] dark:text-[#6B778D] dark:decoration-[#4B5568]'
              : 'text-[#181E29] dark:text-[#F1F5F9]'
          }`}
        >
          {task.title}
        </p>

        {task.description && (
          <p
            className={`mt-1 line-clamp-2 text-[13px] leading-relaxed ${
              task.completed
                ? 'text-[#95A0B1] dark:text-[#5B667A]'
                : 'text-[#647084] dark:text-[#94A3B8]'
            }`}
          >
            {task.description}
          </p>
        )}

        {/* Clean unboxed metadata row with typographic separators */}
        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[#647084] dark:text-[#94A3B8]">
          <span
            className={`font-medium ${categoryMeta.textLight} ${categoryMeta.textDark}`}
          >
            {categoryMeta.label}
          </span>

          <span aria-hidden="true" className="text-[#CBD5E1] dark:text-[#3A4559]">
            ·
          </span>

          <span className={`inline-flex items-center gap-1 ${priorityMeta.textClass}`}>
            <Flag className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>{priorityMeta.label}</span>
          </span>

          {showDate && (
            <>
              <span aria-hidden="true" className="text-[#CBD5E1] dark:text-[#3A4559]">
                ·
              </span>
              <span
                className={`inline-flex items-center gap-1 tabular-nums ${
                  isOverdue && highlightUrgent
                    ? 'font-medium text-[#B43C4B] dark:text-[#F28E99]'
                    : ''
                }`}
              >
                {isOverdue && <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />}
                <span>{isOverdue ? `Overdue · ${formatShortDate(task.date)}` : formatShortDate(task.date)}</span>
              </span>
            </>
          )}
        </div>
      </button>

      <div className="-mr-2 flex shrink-0 items-center pt-0.5">
        <button
          type="button"
          onClick={() => onEdit(task)}
          aria-label={`Edit "${task.title}"`}
          className="flex h-10 w-10 items-center justify-center rounded-xl text-[#8A95A6] transition-colors hover:bg-[#F1F3F7] hover:text-[#181E29] active:scale-95 dark:text-[#6B778D] dark:hover:bg-[#1F2633] dark:hover:text-[#F1F5F9]"
        >
          <Pencil className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(task.id);
          }}
          aria-label={`Delete "${task.title}"`}
          className="flex h-10 w-10 items-center justify-center rounded-xl text-[#8A95A6] transition-colors hover:bg-[#FDEDEF] hover:text-[#B43C4B] active:scale-95 dark:text-[#6B778D] dark:hover:bg-[#361C22] dark:hover:text-[#F28E99]"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
