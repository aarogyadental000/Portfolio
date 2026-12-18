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
    <section className="bg-secondary py-16 lg:py-24">
      <div className="mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-8">
        <SectionHeadingSkeleton />
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:flex lg:h-[500px] lg:gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton
              key={i}
              className={`min-h-[380px] w-full rounded-3xl lg:min-h-0 ${
                i === 2 ? "order-first sm:col-span-2 lg:order-none lg:flex-[2.8]" : "lg:flex-1"
              }`}
            />
          ))}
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
