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
  const [index, setIndex] = useState(leadIndex);
  const [activeCard, setActiveCard] = useState(leadIndex);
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

  const expandedFlex = doctors.length <= 3 ? "lg:flex-[2.2]" : "lg:flex-[2.8]";

  return (
    <section id="doctor" className="relative overflow-hidden bg-secondary py-16 lg:py-24">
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
          <div
            onMouseLeave={() => setActiveCard(leadIndex)}
            className={`mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:flex lg:h-[500px] lg:flex-row lg:gap-3 ${
              doctors.length <= 3 ? "lg:mx-auto lg:max-w-6xl" : ""
            }`}
          >
            {doctors.map((item, i) => {
              const isActive = activeCard === i;
              const isLead = i === leadIndex;
              return (
                <article
                  key={item.photoUrl}
                  onMouseEnter={() => setActiveCard(i)}
                  onFocus={() => setActiveCard(i)}
                  className={`group relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-3xl border bg-ink-950 transition-[flex-grow,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:min-h-0 lg:min-w-0 ${
                    isLead ? "order-first sm:col-span-2 lg:order-none lg:col-span-1" : ""
                  } ${
                    isActive
                      ? `${expandedFlex} border-brand-400/80 shadow-[0_24px_48px_-12px_rgba(3,105,161,0.38)]`
                      : "lg:flex-1 border-white/15 shadow-lg shadow-ink-950/15"
                  }`}
                >
                  {/* Full-bleed portrait photo trigger */}
                  <button
                    type="button"
                    onClick={() => {
                      setIndex(i);
                      setShowPhoto(true);
                    }}
                    aria-label={`View ${item.name}'s photo`}
                    className="absolute inset-0 z-0 h-full w-full overflow-hidden"
                  >
                    <Image
                      src={item.photoUrl}
                      alt={item.photoAlt}
                      fill
                      sizes={
                        isActive
                          ? "(min-width: 1024px) 38vw, 100vw"
                          : "(min-width: 1024px) 18vw, (min-width: 640px) 50vw, 100vw"
                      }
                      className={`object-cover object-top transition-all duration-700 ease-out ${
                        isActive
                          ? "scale-[1.03] brightness-100 group-hover:scale-105"
                          : "scale-100 lg:brightness-75 lg:saturate-90 group-hover:brightness-95"
                      }`}
                    />
                  </button>

                  {/* Top brand glow bar on active card */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r from-brand-300 via-sky-200 to-brand-500 transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  {/* Diagonal light sheen sweep on active */}
                  {isActive && (
                    <div
                      key={`sheen-${item.photoUrl}-${activeCard}`}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/2 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-card-sheen"
                    />
                  )}

                  {/* Dark gradient scrim for legibility */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-500 ${
                      isActive
                        ? "bg-gradient-to-t from-ink-950/95 via-ink-950/45 to-ink-950/10"
                        : "bg-gradient-to-t from-ink-950/95 via-ink-950/35 to-ink-950/15"
                    }`}
                  />

                  {/* Top badges */}
                  <div className="pointer-events-none absolute inset-x-3.5 top-3.5 z-20 flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold text-white backdrop-blur-md transition-colors ${
                        isLead
                          ? "border-brand-300/60 bg-brand-700/85"
                          : "border-white/20 bg-ink-950/60"
                      }`}
                    >
                      <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-brand-200" aria-hidden="true" />
                      {isLead ? `Lead • ${item.experience}` : item.experience}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-ink-950/55 text-white backdrop-blur-md transition-all duration-300 ${
                        isActive ? "scale-100 opacity-100" : "scale-90 opacity-0"
                      }`}
                    >
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </div>

                  {/* Bottom details overlay */}
                  <div
                    className={`relative z-20 m-3 rounded-2xl border p-4 text-left backdrop-blur-md transition-all duration-500 ${
                      isActive
                        ? "border-brand-300/40 bg-ink-950/75"
                        : "border-white/10 bg-ink-950/55"
                    }`}
                  >
                    <span className="inline-block rounded-full bg-brand-400/20 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-brand-200">
                      {item.specialization}
                    </span>
                    <h3
                      className={`mt-1.5 font-bold tracking-tight text-white transition-all duration-300 ${
                        isActive ? "text-lg sm:text-xl" : "text-base"
                      }`}
                    >
                      {item.name}
                    </h3>

                    {/* Expanded bio & CTAs (always shown on < lg, smoothly revealed on lg active) */}
                    <div
                      className={`transition-all duration-300 ${
                        isActive
                          ? "mt-2 opacity-100 lg:delay-100"
                          : "mt-2 opacity-100 lg:mt-0 lg:max-h-0 lg:overflow-hidden lg:opacity-0"
                      }`}
                    >
                      <p className="text-xs font-medium text-brand-200/90">
                        {item.qualification}
                      </p>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/80">
                        {item.bio}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setIndex(i);
                            setShowBio(true);
                          }}
                          aria-label={`Read ${item.name}'s bio`}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-ink-950 shadow-sm transition-colors hover:bg-brand-100"
                        >
                          Read Bio
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setIndex(i);
                            setHoursBackToBio(false);
                            setShowHours(true);
                          }}
                          aria-label={`View ${item.name}'s working hours`}
                          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                        >
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          Hours
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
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
