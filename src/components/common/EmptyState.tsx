import React from 'react';
import { Link } from 'react-router-dom';

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  actionTo?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  actionTo,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="mx-auto max-w-md rounded-2xl border border-black/[0.06] bg-white px-6 py-12 text-center shadow-xs">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F766E]/10 text-[#0F766E]">
        {icon}
      </div>
      <h2 className="text-lg font-bold text-[#18181B]">{title}</h2>
      <p className="mt-2 text-sm text-[#52525B] leading-relaxed">{description}</p>
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#0F766E] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#115E59] whitespace-nowrap"
        >
          {actionLabel}
        </Link>
      )}
      {actionLabel && onAction && !actionTo && (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#0F766E] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#115E59] whitespace-nowrap"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
