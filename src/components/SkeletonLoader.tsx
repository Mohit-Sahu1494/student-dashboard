"use client";

export function SkeletonTile() {
  return (
    <div className="relative w-full h-full rounded-[2rem] overflow-hidden bg-white/[0.02] border border-white/[0.05] p-8">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-2xl bg-white/[0.05] animate-pulse" />
        <div className="space-y-2">
          <div className="w-32 h-4 bg-white/[0.05] rounded animate-pulse" />
          <div className="w-20 h-3 bg-white/[0.05] rounded animate-pulse" />
        </div>
      </div>
      <div className="space-y-4">
        <div className="w-full h-4 bg-white/[0.05] rounded animate-pulse" />
        <div className="w-3/4 h-4 bg-white/[0.05] rounded animate-pulse" />
        <div className="w-1/2 h-4 bg-white/[0.05] rounded animate-pulse" />
      </div>
      <div className="mt-8 w-full h-2 bg-white/[0.05] rounded-full animate-pulse" />
      
      {/* Shimmer effect */}
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/[0.03] to-transparent" />
    </div>
  );
}

export function SkeletonHero() {
  return (
    <div className="relative w-full h-[300px] rounded-[2.5rem] overflow-hidden bg-white/[0.02] border border-white/[0.05] p-12">
      <div className="flex flex-col lg:flex-row gap-12 items-center h-full">
        <div className="flex-1 space-y-6 w-full">
          <div className="w-32 h-6 bg-white/[0.05] rounded-full animate-pulse" />
          <div className="space-y-3">
            <div className="w-3/4 h-12 bg-white/[0.05] rounded-xl animate-pulse" />
            <div className="w-1/2 h-12 bg-white/[0.05] rounded-xl animate-pulse" />
          </div>
          <div className="w-2/3 h-6 bg-white/[0.05] rounded animate-pulse" />
        </div>
        <div className="w-full lg:w-[400px] space-y-4">
          <div className="h-24 bg-white/[0.05] rounded-3xl animate-pulse" />
          <div className="h-24 bg-white/[0.05] rounded-3xl animate-pulse" />
        </div>
      </div>
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/[0.03] to-transparent" />
    </div>
  );
}
