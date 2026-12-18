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

  const isThreeDoctors = doctors.length === 3;

  return (
    <section id="doctor" className="relative overflow-hidden bg-secondary py-16 lg:py-22">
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

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-6">
          {doctors.map((item, i) => {
            const isLead = i === 0;
            const isTopRow = isThreeDoctors ? isLead : i < 2;
            const spanClass = isThreeDoctors
              ? isLead
                ? "lg:col-span-6 lg:mx-auto lg:w-full lg:max-w-4xl"
                : "lg:col-span-3"
              : isTopRow
                ? "lg:col-span-3"
                : "lg:col-span-2";

            return (
              <Reveal
                key={item.photoUrl}
                variant="zoom"
                delay={i * 75}
                className={`h-full ${spanClass}`}
              >
                <article
                  className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border bg-card text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-brand-400/80 hover:shadow-[0_20px_42px_-12px_rgba(3,105,161,0.32)] sm:flex-row ${
                    isLead
                      ? "border-brand-400/60 shadow-[0_14px_34px_-10px_rgba(3,105,161,0.22)]"
                      : "border-border shadow-sm shadow-ink-950/5"
                  }`}
                >
                  {/* Top brand glow bar */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 z-20 h-1 bg-gradient-to-r from-brand-400 via-sky-300 to-brand-600 transition-opacity duration-500 ${
                      isLead ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    }`}
                  />

                  {/* Left portrait photo */}
                  <button
                    type="button"
                    onClick={() => {
                      setIndex(i);
                      setShowPhoto(true);
                    }}
                    aria-label={`View ${item.name}'s photo`}
                    className={`relative h-72 w-full shrink-0 overflow-hidden sm:h-auto ${
                      isTopRow ? "sm:w-52 lg:w-56" : "sm:w-44 lg:w-40 xl:w-44"
                    }`}
                  >
                    <Image
                      src={item.photoUrl}
                      alt={item.photoAlt}
                      fill
                      sizes={
                        isTopRow
                          ? "(min-width: 1024px) 240px, (min-width: 640px) 208px, 100vw"
                          : "(min-width: 1024px) 180px, (min-width: 640px) 176px, 100vw"
                      }
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-card-sheen"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/35 via-transparent to-transparent"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-ink-950/60 text-white backdrop-blur-md transition-all duration-300 lg:scale-90 lg:opacity-0 lg:group-hover:scale-100 lg:group-hover:opacity-100"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </span>
                  </button>

                  {/* Right details column */}
                  <div className={`flex flex-1 flex-col ${isTopRow ? "p-5 sm:p-6" : "p-4 sm:p-5"}`}>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-block rounded-full bg-accent/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-accent">
                          {item.specialization}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            isLead
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          <BadgeCheck className="h-3 w-3 shrink-0" aria-hidden="true" />
                          {isLead ? `Lead • ${item.experience}` : item.experience}
                        </span>
                      </div>

                      <h3
                        className={`mt-2 font-bold tracking-tight text-foreground ${
                          isTopRow ? "text-xl" : "text-lg"
                        }`}
                      >
                        {item.name}
                      </h3>

                      <p className="mt-1 text-xs font-medium text-muted-foreground">
                        {item.qualification}
                      </p>

                      {isTopRow && (
                        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                          {item.bio}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setIndex(i);
                          setShowBio(true);
                        }}
                        aria-label={`Read ${item.name}'s bio`}
                        className={`group/btn inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                          isLead
                            ? "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90"
                            : "border border-border bg-background text-foreground hover:border-accent hover:text-accent"
                        }`}
                      >
                        Read Bio
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setIndex(i);
                          setHoursBackToBio(false);
                          setShowHours(true);
                        }}
                        aria-label={`View ${item.name}'s working hours`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
                      >
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        Hours
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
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
