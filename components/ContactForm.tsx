"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import {
  AlertCircle,
  CheckCircle2,
  Send,
} from "lucide-react";
import { getServiceBySlug, services } from "@/data/services";
import { useBranch } from "./BranchProvider";

type Status = "idle" | "submitting" | "success" | "error";

const inputClasses =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground transition-all placeholder:text-muted-foreground focus:border-accent focus:outline-none focus:ring-2 focus:ring-ring/30";

const labelClasses =
  "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted-foreground";

const initialForm = {
  name: "",
  phone: "",
  service: "",
  date: "",
  message: "",
};

export default function ContactForm() {
  const { branch } = useBranch();
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [form, setForm] = useState(initialForm);
  const [highlighted, setHighlighted] = useState(false);
  const [minDate, setMinDate] = useState<string | undefined>(undefined);
  const highlightTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const now = new Date();
    const localDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    const minTimer = window.setTimeout(() => setMinDate(localDate), 0);

    const params = new URLSearchParams(window.location.search);
    const slug = params.get("service");
    if (!slug) return () => window.clearTimeout(minTimer);

    const service = getServiceBySlug(slug);
    if (!service) return () => window.clearTimeout(minTimer);

    const timer = window.setTimeout(() => {
      setForm((current) => ({ ...current, service: service.title }));
      setHighlighted(true);
      window.clearTimeout(highlightTimer.current);
      highlightTimer.current = window.setTimeout(
        () => setHighlighted(false),
        2600,
      );
    }, 0);

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(timer);
      window.clearTimeout(highlightTimer.current);
    };
  }, []);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const botcheck = event.currentTarget.querySelector<HTMLInputElement>(
      'input[name="botcheck"]',
    );

    setStatus("submitting");
    try {
      const response = await fetch("/api/appointment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          branch: branch.shortName,
          name: form.name,
          phone: form.phone,
          service: form.service,
          date: form.date,
          message: form.message,
          botcheck: botcheck?.checked ?? false,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (!response.ok || !data?.success) {
        setErrorMessage(data?.message ?? null);
        throw new Error("Submission failed");
      }

      setStatus("success");
      setForm(initialForm);
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="h-full rounded-3xl border border-border bg-card p-7 shadow-sm sm:p-8">
      <h3 className="text-xl font-semibold tracking-tight text-foreground">
        Book an Appointment
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
        Send us your details and we will get back to you to confirm your visit.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input
          type="checkbox"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cf-name" className={labelClasses}>
              Full name
            </label>
            <input
              id="cf-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              className={inputClasses}
            />
          </div>
          <div>
            <label htmlFor="cf-phone" className={labelClasses}>
              Phone
            </label>
            <input
              id="cf-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="98XXXXXXXX"
              value={form.phone}
              onChange={handleChange}
              className={inputClasses}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="cf-service" className={labelClasses}>
              Service
            </label>
            <select
              id="cf-service"
              name="service"
              value={form.service}
              onChange={handleChange}
              required
              className={`${inputClasses} ${
                highlighted ? "animate-field-pulse border-accent" : ""
              }`}
            >
              <option value="">Choose a service</option>
              {services.map((service) => (
                <option key={service.title} value={service.title}>
                  {service.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="cf-date" className={labelClasses}>
              Preferred date
            </label>
            <input
              id="cf-date"
              name="date"
              type="date"
              required
              min={minDate}
              value={form.date}
              onChange={handleChange}
              className={inputClasses}
            />
          </div>
        </div>

        <div>
          <label htmlFor="cf-message" className={labelClasses}>
            Message
          </label>
          <textarea
            id="cf-message"
            name="message"
            rows={4}
            placeholder="Tell us briefly what you need help with."
            value={form.message}
            onChange={handleChange}
            className={inputClasses}
          />
        </div>

        {status === "error" && (
          <p
            role="alert"
            className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700 dark:bg-red-950/40 dark:text-red-300"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {errorMessage ??
              "Something went wrong. Please try again, or message us on WhatsApp."}
          </p>
        )}

        {status === "success" && (
          <p
            role="status"
            className="flex items-start gap-2 rounded-xl bg-sky-50 p-3 text-sm font-medium text-sky-700 dark:bg-sky-950/40 dark:text-sky-300"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            Thank you! Your request has been sent. We will contact you shortly.
          </p>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="flex w-full mx-auto items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm shadow-brand-900/10 transition-all hover:bg-primary/90 hover:shadow-md hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 active:translate-y-0"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {status === "submitting" ? "Sending…" : "Send request"}
        </button>
      </form>
    </div>
  );
}
