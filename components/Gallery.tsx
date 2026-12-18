"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import type { GalleryImage } from "@/lib/gallery";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { ButtonLink } from "./Buttons";
import { useBranch } from "./BranchProvider";

const PER_PAGE_DESKTOP = 9;
const PER_PAGE_MOBILE = 6;
const HOME_PREVIEW_LIMIT = 6;

type GalleryProps = {
  imagesByBranch: Record<string, GalleryImage[]>;
};

export default function Gallery({ imagesByBranch }: GalleryProps) {
  const { branch } = useBranch();
  const galleryImages = imagesByBranch[branch.slug] ?? [];

  return (
    <section id="gallery" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Our Clinic"
            title="Our Work, Our Space"
            description="A calm, modern clinic paired with real results from our patients."
          />
        </Reveal>

        <HomePreview
          key={branch.slug}
          images={galleryImages}
          branchName={branch.shortName}
        />
      </div>
    </section>
  );
}

export function FullGallery({ imagesByBranch }: GalleryProps) {
  const { branch } = useBranch();
  const galleryImages = imagesByBranch[branch.slug] ?? [];

  return (
    <>
      <section className="relative overflow-hidden bg-secondary pb-16 pt-28 lg:pb-20 lg:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-brand-100/60 blur-3xl dark:bg-brand-400/10"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <Link
              href="/#gallery"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-accent"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Gallery
            </Link>

            <p className="mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              <span aria-hidden="true" className="h-px w-6 bg-brand-400" />
              Our Clinic
            </p>
            <h1 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Our work, our space — {branch.shortName}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {galleryImages.length > 0
                ? `Browse through ${galleryImages.length} photos showcasing our ${branch.shortName} clinic and patient results.`
                : `Photos of our ${branch.shortName} clinic and patient results are being added.`}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid
            key={branch.slug}
            images={galleryImages}
            branchName={branch.shortName}
          />
        </div>
      </section>
    </>
  );
}

function subscribeToBreakpoint(onChange: () => void) {
  const media = window.matchMedia("(min-width: 768px)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function usePerPage() {
  return useSyncExternalStore(
    subscribeToBreakpoint,
    () =>
      window.matchMedia("(min-width: 768px)").matches
        ? PER_PAGE_DESKTOP
        : PER_PAGE_MOBILE,
    () => PER_PAGE_DESKTOP,
  );
}

function HomePreview({
  images,
  branchName,
}: {
  images: GalleryImage[];
  branchName: string;
}) {
  const preview = images.slice(0, HOME_PREVIEW_LIMIT);
  const hasMore = images.length > preview.length;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      <div
        id="gallery-grid"
        className="mt-14 grid scroll-mt-24 grid-cols-2 gap-4 md:grid-cols-3 md:auto-rows-[13rem]"
      >
        {preview.length === 0 && <EmptyGallery branchName={branchName} />}
        {preview.map((image, index) => (
          <GalleryItem
            key={image.src}
            image={image}
            index={index}
            onOpen={(i) => setLightboxIndex(i)}
          />
        ))}
      </div>

      {hasMore && (
        <div className="mt-10 flex justify-center">
          <ButtonLink href="/gallery" size="lg">
            View Full Gallery
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      )}

      <GalleryLightbox
        images={preview}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
      />
    </>
  );
}

function GalleryGrid({
  images,
  branchName,
}: {
  images: GalleryImage[];
  branchName: string;
}) {
  const perPage = usePerPage();
  const [page, setPage] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const pageCount = Math.max(1, Math.ceil(images.length / perPage));
  const current = Math.min(page, pageCount - 1);
  const start = current * perPage;
  const pageImages = images.slice(start, start + perPage);

  const goTo = (target: number) => {
    const next = Math.min(Math.max(target, 0), pageCount - 1);
    setPage(next);
    document
      .getElementById("gallery-grid")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <div
        id="gallery-grid"
        className="mt-6 grid scroll-mt-24 grid-cols-2 gap-4 md:grid-cols-3 md:auto-rows-[13rem]"
      >
        {pageImages.length === 0 && <EmptyGallery branchName={branchName} />}
        {pageImages.map((image, index) => (
          <GalleryItem
            key={image.src}
            image={image}
            index={index}
            onOpen={(i) => setLightboxIndex(start + i)}
          />
        ))}
      </div>

      {pageCount > 1 && (
        <nav
          aria-label="Gallery pages"
          className="mt-10 flex items-center justify-center gap-2"
        >
          <button
            type="button"
            onClick={() => goTo(current - 1)}
            disabled={current === 0}
            aria-label="Previous page"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-all hover:border-accent hover:text-accent hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          {Array.from({ length: pageCount }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-current={i === current ? "page" : undefined}
              aria-label={`Go to page ${i + 1}`}
              className={`h-11 w-11 rounded-full text-sm font-medium transition-all ${
                i === current
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-card text-foreground hover:border-accent hover:text-accent hover:shadow-sm"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            type="button"
            onClick={() => goTo(current + 1)}
            disabled={current === pageCount - 1}
            aria-label="Next page"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-all hover:border-accent hover:text-accent hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </nav>
      )}

      <GalleryLightbox
        images={images}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
      />
    </>
  );
}

function GalleryItem({
  image,
  index,
  onOpen,
}: {
  image: GalleryImage;
  index: number;
  onOpen: (index: number) => void;
}) {
  const layoutClass =
    index === 0
      ? "md:col-span-2 md:row-span-2"
      : index === 1 || index === 2
        ? "md:col-start-3"
        : "";

  return (
    <div
      className={`group relative h-full overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${layoutClass}`}
    >
      <button
        type="button"
        onClick={() => onOpen(index)}
        aria-label={`View photo: ${image.alt}`}
        className="absolute inset-0 z-10 w-full cursor-pointer text-left"
      />
      <div className="relative aspect-[4/3] md:absolute md:inset-0 md:aspect-auto">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={
            index === 0
              ? "(min-width: 1024px) 66vw, (min-width: 768px) 33vw, 50vw"
              : "(min-width: 1024px) 33vw, (min-width: 768px) 33vw, 50vw"
          }
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-background/90 text-foreground shadow-md backdrop-blur opacity-0 transition-all duration-300 group-hover:opacity-100"
      >
        <Maximize2 className="h-4 w-4" />
      </span>
    </div>
  );
}

function GalleryLightbox({
  images,
  index,
  onClose,
  onIndexChange,
}: {
  images: GalleryImage[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (next: number) => void;
}) {
  const current = index !== null ? images[index] : undefined;
  const isOpen = current !== undefined && index !== null;
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen) {
      if (!dialog.open) dialog.showModal();
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
    if (dialog.open) dialog.close();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        onIndexChange((index - 1 + images.length) % images.length);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        onIndexChange((index + 1) % images.length);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, index, images.length, onIndexChange]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      aria-label="Photo lightbox"
      className="fixed inset-0 m-auto hidden max-h-none max-w-none h-dvh w-screen items-center justify-center bg-transparent p-4 open:flex backdrop:bg-ink-950/90 backdrop:backdrop-blur-md"
    >
      {isOpen && (
        <>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image viewer"
            className="absolute right-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onIndexChange((index - 1 + images.length) % images.length);
                }}
                aria-label="Previous photo"
                className="absolute left-4 top-1/2 z-50 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onIndexChange((index + 1) % images.length);
                }}
                aria-label="Next photo"
                className="absolute right-4 top-1/2 z-50 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </>
          )}

          <div
            className="relative max-h-[85vh] max-w-[92vw] overflow-hidden rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] w-[88vw] max-w-4xl max-h-[75vh]">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="90vw"
                className="object-contain"
                loading="eager"
              />
            </div>
            <div className="bg-ink-950/85 px-4 py-3 text-center text-xs text-white/80">
              <span className="font-semibold text-white">
                {index + 1} of {images.length}
              </span>
              {current.alt && (
                <>
                  <span className="mx-2">•</span>
                  <span>{current.alt}</span>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}

function EmptyGallery({ branchName }: { branchName: string }) {
  return (
    <div className="col-span-2 flex flex-col items-center gap-3 rounded-2xl border border-border bg-card px-6 py-16 text-center md:col-span-3">
      <p className="font-semibold text-foreground">Gallery coming soon</p>
      <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
        Photos of our {branchName} clinic and patient results are being added.
      </p>
    </div>
  );
}