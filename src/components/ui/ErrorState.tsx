import React from "react";

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({
  message = "Something went wrong.",
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="text-4xl mb-4">⚠️</div>
      <p className="text-parchment-100/60 text-lg mb-6">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-6 py-2 border border-saffron-500 text-saffron-400 rounded-full hover:bg-saffron-500 hover:text-ink-900 transition-all duration-200 font-body text-sm tracking-wider"
        >
          Try Again
        </button>
      )}
    </div>
  );
}

export function EmptyState({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="text-4xl mb-4">📭</div>
      <p className="text-parchment-100/50 text-lg">{label}</p>
    </div>
  );
}
