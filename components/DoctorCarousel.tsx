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
  const foundLead = doctors.findIndex((item) => item.isLead);
  const leadIndex = foundLead >= 0 ? foundLead : 0;
  const [activeIndex, setActiveIndex] = useState(leadIndex);
  const doctor = doctors[activeIndex] ?? doctors[0];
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

  const dockGridClass =
    doctors.length <= 3
      ? "grid-cols-1 sm:grid-cols-3 max-w-3xl mx-auto"
      : doctors.length === 4
        ? "grid-cols-2 sm:grid-cols-4"
        : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5";

  const isLeadActive = activeIndex === leadIndex;

  return (
    <section id="doctor" className="relative overflow-hidden bg-secondary py-16 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-10 h-80 w-80 rounded-full bg-brand-200/40 blur-3xl dark:bg-brand-500/10"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Meet Your Dentist"
            title="Our Specialists"
            description="Led by Consultant Maxillofacial Surgeon Dr. Puspadip Kharel, our specialists deliver complete dental care under one roof."
          />
        </Reveal>

        {/* Mobile / Tablet (< lg): original card stack */}
        <div className="mt-12 flex flex-wrap items-stretch justify-center gap-5 lg:hidden">
          {doctors.map((item, i) => (
            <Reveal
              key={item.photoUrl}
              delay={(i % 2) * 80}
              className="h-full w-full sm:w-[calc(50%-0.625rem)]"
            >
              <div className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border bg-card text-left shadow-sm shadow-ink-950/5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md">
                <button
                  type="button"
                  onClick={() => {
                    setActiveIndex(i);
                    setShowPhoto(true);
                  }}
                  aria-label={`View ${item.name}'s photo`}
                  className="relative block aspect-[3/4] w-full overflow-hidden"
                >
                  <Image
                    src={item.photoUrl}
                    alt={item.photoAlt}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink-950/40 via-transparent to-transparent"
                  />
                </button>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-bold tracking-tight text-foreground">
                    {item.name}
                  </h3>
                  <span className="mt-2 inline-block w-fit rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
                    {item.specialization}
                  </span>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {item.qualification}
                  </p>
                  <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-accent">
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.experience}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveIndex(i);
                      setShowBio(true);
                    }}
                    aria-label={`Read ${item.name}'s bio`}
                    className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors group-hover:border-accent group-hover:text-accent"
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Desktop (>= lg): Spotlight Stage + Selector Dock */}
        <div className="hidden lg:block">
          {/* Spotlight Stage */}
          <Reveal variant="zoom" delay={60}>
            <div className="mt-10 overflow-hidden rounded-3xl border border-border bg-card shadow-lg shadow-ink-950/5">
              <div className="grid grid-cols-[380px_1fr] items-stretch">
                {/* Spotlight Portrait (natural 4:5 ratio, zero text overlap) */}
                <button
                  type="button"
                  onClick={() => setShowPhoto(true)}
                  aria-label={`View ${doctor.name}'s photo`}
                  className="group relative block aspect-[4/5] h-full min-h-[420px] w-full overflow-hidden bg-muted"
                >
                  <Image
                    key={doctor.photoUrl}
                    src={doctor.photoUrl}
                    alt={doctor.photoAlt}
                    fill
                    loading="eager"
                    sizes="380px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 animate-hero-fade"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-card-sheen"
                  />
                  <span className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-ink-950/55 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>

                {/* Spotlight Details */}
                <div
                  key={`info-${doctor.photoUrl}`}
                  aria-live="polite"
                  className="flex flex-col justify-between p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
                        {doctor.specialization}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                          isLeadActive
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-foreground"
                        }`}
                      >
                        <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        {isLeadActive ? `Lead • ${doctor.experience}` : doctor.experience}
                      </span>
                    </div>

                    <h3 className="mt-3 text-3xl font-bold tracking-tight text-foreground">
                      {doctor.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-accent">
                      {doctor.qualification}
                    </p>

                    <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                      {doctor.bio}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-5">
                    <BookButton />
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
              </div>
            </div>
          </Reveal>

          {/* Bottom Selector Dock */}
          <div
            role="tablist"
            aria-label="Select a specialist"
            className={`mt-5 grid gap-3 ${dockGridClass}`}
          >
            {doctors.map((item, i) => {
              const isSelected = activeIndex === i;
              const isLead = i === leadIndex;
              return (
                <button
                  key={item.photoUrl}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(i)}
                  onMouseEnter={() => setActiveIndex(i)}
                  className={`group flex items-center gap-3 rounded-2xl border p-3 text-left transition-all duration-300 ${
                    isSelected
                      ? "-translate-y-1 border-primary bg-card shadow-md shadow-brand-900/10 ring-2 ring-primary/20"
                      : "border-border bg-card/70 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-card hover:shadow-sm"
                  }`}
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-muted">
                    <Image
                      src={item.photoUrl}
                      alt={item.photoAlt}
                      fill
                      sizes="64px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {item.name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {isLead ? "Lead Surgeon" : item.specialization}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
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
