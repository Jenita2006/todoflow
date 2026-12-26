import { useEffect, useRef, useState } from 'react';

interface TaskCheckboxProps {
  checked: boolean;
  label: string;
  onToggle: () => void;
}

export function TaskCheckbox({ checked, label, onToggle }: TaskCheckboxProps) {
  const [bursting, setBursting] = useState(false);
  const wasCheckedRef = useRef(checked);

  useEffect(() => {
    if (!wasCheckedRef.current && checked) {
      setBursting(true);
      const timer = window.setTimeout(() => setBursting(false), 420);
      wasCheckedRef.current = checked;
      return () => window.clearTimeout(timer);
    }
    wasCheckedRef.current = checked;
  }, [checked]);

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={checked ? `Mark "${label}" as incomplete` : `Mark "${label}" as completed`}
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      className="relative -ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-transform active:scale-90"
    >
      {bursting && (
        <span
          aria-hidden="true"
          className="animate-ripple-burst pointer-events-none absolute h-6 w-6 rounded-full border-2 border-[var(--accent)]"
        />
      )}
      <span
        className={`flex h-[22px] w-[22px] items-center justify-center rounded-full border transition-all duration-200 ${
          checked
            ? 'animate-check-pop border-[var(--accent)] bg-[var(--accent)] text-white shadow-[0_2px_8px_var(--accent-ring)]'
            : 'border-[#C5CDD9] bg-white hover:border-[var(--accent)] dark:border-[#3D475B] dark:bg-[#171C26] dark:hover:border-[var(--accent)]'
        }`}
      >
        {checked && (
          <svg
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3.5 8.5L6.5 11.5L12.5 4.5" className="animate-check-draw" />
          </svg>
        )}
      </span>
    </button>
  );
}
