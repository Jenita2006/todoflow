import { Plus } from 'lucide-react';

interface EmptyStateProps {
  variant: 'today' | 'upcoming' | 'completed' | 'calendar' | 'search';
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  variant,
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#DDE3ED] bg-white/70 px-6 py-10 text-center dark:border-[#2A3346] dark:bg-[#171C26]/60">
      <div
        className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]"
        aria-hidden="true"
      >
        {variant === 'today' && (
          <svg viewBox="0 0 28 28" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="14" cy="14" r="9" />
            <path d="M10.2 14.3l2.6 2.6 5.2-5.4" />
          </svg>
        )}
        {variant === 'upcoming' && (
          <svg viewBox="0 0 28 28" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="6" width="20" height="17" rx="4" />
            <path d="M9 3.5v4M19 3.5v4M4 11.5h20" />
            <path d="M11 16.5h6" />
          </svg>
        )}
        {variant === 'completed' && (
          <svg viewBox="0 0 28 28" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 14.5l4.2 4.2L21 9" />
            <path d="M7 22h14" />
          </svg>
        )}
        {variant === 'calendar' && (
          <svg viewBox="0 0 28 28" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="6" width="20" height="17" rx="4" />
            <path d="M9 3.5v4M19 3.5v4M4 11.5h20" />
            <circle cx="14" cy="17" r="1.5" fill="currentColor" stroke="none" />
          </svg>
        )}
        {variant === 'search' && (
          <svg viewBox="0 0 28 28" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12.5" cy="12.5" r="6.5" />
            <path d="M17.5 17.5L22.5 22.5" />
          </svg>
        )}
      </div>

      <h3 className="font-display text-[17px] font-semibold text-[#181E29] dark:text-[#F1F5F9]">
        {title}
      </h3>
      <p className="mt-1.5 max-w-xs text-[14px] leading-relaxed text-[#647084] dark:text-[#94A3B8]">
        {description}
      </p>

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-[14px] font-medium text-white shadow-[0_4px_12px_var(--accent-ring)] transition-all hover:bg-[var(--accent-hover)] active:scale-[0.98]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>{actionLabel}</span>
        </button>
      )}
    </div>
  );
}
