"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Clock,
  Maximize2,
  UserRound,
  X,
} from "lucide-react";
import type { Doctor } from "@/data/doctor";
import { BookButton } from "./Buttons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function DoctorCarousel({ doctors }: { doctors: Doctor[] }) {
  const [index, setIndex] = useState(0);
  const doctor = doctors[index];
  const [showHours, setShowHours] = useState(false);
  const hoursDialogRef = useRef<HTMLDialogElement>(null);
  const [showBio, setShowBio] = useState(false);
  const bioDialogRef = useRef<HTMLDialogElement>(null);
  const [showPhoto, setShowPhoto] = useState(false);
  const photoDialogRef = useRef<HTMLDialogElement>(null);
  const [hoursBackToBio, setHoursBackToBio] = useState(false);

  useEffect(() => {
    const dialog = hoursDialogRef.current;
    if (!dialog) return;
    if (showHours && !dialog.open) dialog.showModal();
    else if (!showHours && dialog.open) dialog.close();
  }, [showHours]);

  useEffect(() => {
    const dialog = bioDialogRef.current;
    if (!dialog) return;
    if (showBio && !dialog.open) dialog.showModal();
    else if (!showBio && dialog.open) dialog.close();
  }, [showBio]);

  useEffect(() => {
    const dialog = photoDialogRef.current;
    if (!dialog) return;
    if (showPhoto && !dialog.open) dialog.showModal();
    else if (!showPhoto && dialog.open) dialog.close();
  }, [showPhoto]);

  useEffect(() => {
    if (!showHours && !showBio && !showPhoto) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [showHours, showBio, showPhoto]);

  const isLead = index === 0;
  const dockColsClass =
    doctors.length <= 3
      ? "sm:grid-cols-3 lg:max-w-4xl lg:mx-auto"
      : doctors.length === 4
        ? "sm:grid-cols-2 lg:grid-cols-4"
        : "sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5";

  return (
    <section id="doctor" className="relative overflow-hidden bg-secondary py-16 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-10 h-80 w-80 rounded-full bg-brand-200/40 blur-3xl dark:bg-brand-500/10"
      />
      <div className="relative mx-auto max-w-[88rem] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Meet Your Dentist"
            title="Our Specialists"
            description="Led by Consultant Maxillofacial Surgeon Dr. Puspadip Kharel, our specialists deliver complete dental care under one roof."
          />
        </Reveal>

        <Reveal variant="zoom" delay={80}>
          <div className="mx-auto mt-10 max-w-6xl">
            {/* Main Spotlight Card */}
            <article className="group relative overflow-hidden rounded-3xl border border-brand-400/50 bg-card shadow-[0_22px_50px_-14px_rgba(3,105,161,0.28)] transition-all duration-500 lg:grid lg:min-h-[360px] lg:grid-cols-[340px_1fr]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-1 bg-gradient-to-r from-brand-400 via-sky-300 to-brand-600"
              />

              {/* Spotlight Portrait */}
              <button
                type="button"
                onClick={() => setShowPhoto(true)}
                aria-label={`View ${doctor.name}'s photo`}
                className="relative block h-80 w-full overflow-hidden lg:h-full"
              >
                <Image
                  key={doctor.photoUrl}
                  src={doctor.photoUrl}
                  alt={doctor.photoAlt}
                  fill
                  sizes="(min-width: 1024px) 340px, 100vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 animate-hero-fade"
                />
                <div
                  key={`sheen-${doctor.photoUrl}`}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent animate-card-sheen"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/45 via-transparent to-transparent"
                />
                <span className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-ink-950/65 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                  <BadgeCheck className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
                  {isLead ? `Lead Specialist • ${doctor.experience}` : doctor.experience}
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-ink-950/65 text-white backdrop-blur-md transition-all duration-300 lg:scale-90 lg:opacity-0 lg:group-hover:scale-100 lg:group-hover:opacity-100"
                >
                  <Maximize2 className="h-4 w-4" />
                </span>
              </button>

              {/* Spotlight Details */}
              <div
                aria-live="polite"
                className="flex flex-col justify-between p-6 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
                      {doctor.specialization}
                    </span>
                    <span className="text-xs font-medium text-muted-foreground">
                      {doctor.qualification}
                    </span>
                  </div>

                  <h3 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {doctor.name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {doctor.bio}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-5">
                  <BookButton />
                  <button
                    type="button"
                    onClick={() => setShowBio(true)}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-background px-5 text-sm font-medium text-foreground transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent hover:shadow-sm"
                  >
                    Full Profile
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setHoursBackToBio(false);
                      setShowHours(true);
                    }}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-background px-5 text-sm font-medium text-foreground transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent hover:shadow-sm"
                  >
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    Working Hours
                  </button>
                </div>
              </div>
            </article>

            {/* Interactive Portrait Dock */}
            <div
              role="tablist"
              aria-label="Select specialist"
              className={`mt-4 grid grid-cols-1 gap-3 ${dockColsClass}`}
            >
              {doctors.map((item, i) => {
                const isSelected = i === index;
                const isItemLead = i === 0;
                return (
                  <button
                    key={item.photoUrl}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onMouseEnter={() => setIndex(i)}
                    onFocus={() => setIndex(i)}
                    onClick={() => setIndex(i)}
                    className={`group/dock relative flex items-center gap-3 rounded-2xl border p-2.5 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isSelected
                        ? "-translate-y-1 border-primary bg-card shadow-[0_14px_30px_-10px_rgba(3,105,161,0.35)] ring-2 ring-primary/20"
                        : "border-border bg-card/75 hover:-translate-y-1 hover:border-brand-400/70 hover:bg-card hover:shadow-md"
                    }`}
                  >
                    <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-xl bg-muted">
                      <Image
                        src={item.photoUrl}
                        alt={item.photoAlt}
                        fill
                        sizes="64px"
                        className="object-cover object-top transition-transform duration-500 group-hover/dock:scale-110"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <p className="truncate text-sm font-bold text-foreground">
                          {item.name}
                        </p>
                      </div>
                      <p className="mt-0.5 truncate text-xs font-medium text-accent">
                        {item.specialization}
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">
                        {isItemLead ? `Lead • ${item.experience}` : item.experience}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>

      <dialog
        ref={bioDialogRef}
        onClose={() => setShowBio(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setShowBio(false);
        }}
        aria-labelledby="doctor-bio-title"
        className="m-auto w-[calc(100%-2rem)] max-w-xl rounded-3xl border border-border bg-card p-6 text-foreground shadow-xl sm:p-8 backdrop:bg-ink-950/50 backdrop:backdrop-blur-sm"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-muted text-accent">
              <UserRound className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2
                id="doctor-bio-title"
                className="text-lg font-semibold tracking-tight text-foreground"
              >
                {doctor.name}
              </h2>
              <p className="text-sm text-muted-foreground">{doctor.specialization}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowBio(false)}
            aria-label="Close doctor bio"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-5 text-base leading-relaxed text-muted-foreground">
          {doctor.bio}
        </p>

        <dl className="mt-6 divide-y divide-border border-y border-border">
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-sm font-medium text-foreground">Qualification</dt>
            <dd className="text-sm text-muted-foreground">{doctor.qualification}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-sm font-medium text-foreground">Experience</dt>
            <dd className="text-sm text-muted-foreground">{doctor.experience}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => {
              setShowBio(false);
              setHoursBackToBio(true);
              setShowHours(true);
            }}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-border bg-background px-6 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent sm:flex-1"
          >
            <Clock className="h-4 w-4" aria-hidden="true" />
            Working Hours
          </button>
          <BookButton
            className="w-full sm:flex-1"
            onClick={() => setShowBio(false)}
          />
        </div>
      </dialog>

      <dialog
        ref={photoDialogRef}
        onClose={() => setShowPhoto(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setShowPhoto(false);
        }}
        aria-labelledby="doctor-photo-title"
        className="m-auto w-full max-w-lg rounded-3xl border border-border bg-card p-4 text-foreground shadow-xl sm:p-6 backdrop:bg-ink-950/70 backdrop:backdrop-blur-sm"
      >
        <div className="relative overflow-hidden rounded-2xl">
          <Image
            src={doctor.photoUrl}
            alt={doctor.photoAlt}
            width={800}
            height={1000}
            className="h-auto w-full object-cover"
            sizes="(min-width: 512px) 32rem, 100vw"
          />
        </div>
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <h2
              id="doctor-photo-title"
              className="font-semibold tracking-tight text-foreground"
            >
              {doctor.name}
            </h2>
            <p className="text-sm text-muted-foreground">
              {doctor.specialization}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowPhoto(false)}
            aria-label="Close photo"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </dialog>

      <dialog
        ref={hoursDialogRef}
        onClose={() => setShowHours(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setShowHours(false);
        }}
        aria-labelledby="working-hours-title"
        className="m-auto w-full max-w-md rounded-3xl border border-border bg-card p-6 text-foreground shadow-xl sm:p-8 backdrop:bg-ink-950/50 backdrop:backdrop-blur-sm"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-muted text-accent">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2
                id="working-hours-title"
                className="font-semibold tracking-tight text-foreground"
              >
                Working Hours
              </h2>
              <p className="text-sm text-muted-foreground">{doctor.name}</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {hoursBackToBio && (
              <button
                type="button"
                onClick={() => {
                  setShowHours(false);
                  setShowBio(true);
                }}
                aria-label="Back to doctor bio"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowHours(false)}
              aria-label="Close working hours"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <dl className="mt-6 divide-y divide-border border-y border-border">
          {doctor.hours.map((entry) => (
            <div
              key={entry.days}
              className="flex items-center justify-between gap-4 py-3"
            >
              <dt className="text-sm font-medium text-foreground">
                {entry.days}
              </dt>
              <dd className="text-sm text-muted-foreground">{entry.time}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6">
          <BookButton className="w-full" onClick={() => setShowHours(false)} />
        </div>
      </dialog>
    </section>
  );
}
