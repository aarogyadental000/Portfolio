"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MapPin } from "lucide-react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { BookButton, CallButton } from "./Buttons";
import { useBranch } from "./BranchProvider";
import { showDoctors } from "@/data/doctor";
import { clinicInfo } from "@/lib/clinic";

const baseNavItems = [
  { href: "/#home", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
];

const navItems = showDoctors
  ? [
      ...baseNavItems.slice(0, 3),
      { href: "/#doctor", label: "Doctor" },
      ...baseNavItems.slice(3),
    ]
  : baseNavItems;

const getId = (href: string) => href.split("#")[1] ?? "";

const sectionIds = navItems.map((item) => getId(item.href));

const sectionTitles: Record<string, string> = {
  home: "Home",
  about: "About Us",
  services: "Services",
  doctor: "Our Doctors",
  gallery: "Gallery",
  faq: "FAQ",
  contact: "Contact",
};

export default function Navbar() {
  const pathname = usePathname();
  const { branch, branches, select } = useBranch();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isServicesRoute =
    pathname === "/services" || pathname.startsWith("/services/");
  const isGalleryRoute = pathname === "/gallery";
  const activeNav = isServicesRoute
    ? "services"
    : isGalleryRoute
      ? "gallery"
      : active;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") return;
    const title = sectionTitles[active];
    if (title) {
      document.title = `${title} | ${clinicInfo.name}`;
    }
  }, [active, pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const firstLink = mobileMenuRef.current?.querySelector<HTMLElement>("a, button");
    firstLink?.focus();
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-border bg-background/90 shadow-sm shadow-ink-950/5 backdrop-blur"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
          scrolled ? "h-16" : "h-18"
        }`}
      >
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = activeNav === getId(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-accent"
                      : "text-muted-foreground hover:text-accent"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-accent transition-opacity ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <BookButton />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-12 w-12 items-center justify-center rounded-xl text-ink-800 transition-all hover:bg-muted active:bg-muted dark:text-ink-300"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          ref={mobileMenuRef}
          id="mobile-menu"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 pt-3 sm:px-6">
            <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Branch:
            </span>
            <div className="inline-flex rounded-full border border-border bg-secondary p-0.5" role="group" aria-label="Select clinic branch">
              {branches.map((item) => {
                const isSelected = item.slug === branch.slug;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => select(item.slug)}
                    aria-pressed={isSelected}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                      isSelected
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.shortName}
                  </button>
                );
              })}
            </div>
          </div>
          <ul className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
            {navItems.map((item) => {
              const isActive = activeNav === getId(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "true" : undefined}
                    className={`flex items-center rounded-xl px-4 py-3.5 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-muted text-accent"
                        : "text-ink-800 hover:bg-muted dark:text-ink-300"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span aria-hidden="true" className="ml-auto h-1.5 w-1.5 rounded-full bg-accent" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mx-auto flex flex-col gap-3 px-4 pb-6 pt-1 sm:px-6">
            <BookButton className="w-full" />
            <CallButton label="Call Now" className="w-full" variant="outline" />
          </div>
        </div>
      )}
    </header>
  );
}
