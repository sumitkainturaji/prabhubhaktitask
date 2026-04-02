import React from "react";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div
      className={`relative overflow-hidden bg-ink-700/40 rounded-lg ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer bg-[length:200%_100%]" />
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="bg-ink-800 border border-saffron-800/20 rounded-2xl overflow-hidden">
      <Skeleton className="h-48 w-full rounded-none" />
      <div className="p-5 space-y-3">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-10 w-full mt-4" />
      </div>
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <div className="min-h-screen bg-ink-900 flex items-center justify-center">
      <div className="max-w-2xl w-full px-8 space-y-6">
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-6 w-3/4 mx-auto" />
        <Skeleton className="h-12 w-48 mx-auto" />
      </div>
    </div>
  );
}
