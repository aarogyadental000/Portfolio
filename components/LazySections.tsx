"use client";

import dynamic from "next/dynamic";

function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div className={`animate-pulse bg-muted ${className}`} aria-hidden="true" />
  );
}

function SectionHeadingSkeleton() {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Skeleton className="mx-auto h-3 w-24 rounded-full" />
      <Skeleton className="mx-auto mt-4 h-8 w-48 rounded-full" />
      <Skeleton className="mx-auto mt-3 h-4 w-64 rounded-full" />
    </div>
  );
}

export const DoctorCarousel = dynamic(() => import("./DoctorCarousel"), {
  loading: () => (
    <section className="bg-secondary py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid min-h-[32rem] items-center gap-10 lg:grid-cols-[5fr_6fr] lg:gap-16">
          <Skeleton className="mx-auto aspect-[4/5] w-full max-w-md rounded-3xl lg:max-w-none" />
          <div className="space-y-4">
            <Skeleton className="h-3 w-32 rounded-full" />
            <Skeleton className="h-9 w-64 rounded-full" />
            <Skeleton className="h-6 w-40 rounded-full" />
            <Skeleton className="h-24 w-full rounded-2xl" />
            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
              <Skeleton className="h-28 rounded-2xl" />
              <Skeleton className="h-28 rounded-2xl" />
              <Skeleton className="h-28 rounded-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  ),
});

export const Gallery = dynamic(() => import("./Gallery"), {
  loading: () => (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeadingSkeleton />
        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 md:auto-rows-[13rem]">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton
              key={i}
              className={`w-full rounded-2xl ${
                i === 0
                  ? "aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto"
                  : "aspect-[4/3] md:aspect-auto"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  ),
});
