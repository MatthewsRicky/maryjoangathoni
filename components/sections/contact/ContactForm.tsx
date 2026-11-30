"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react";

const weddingPackages = [
  "Dream Weaver — Full Package",
  "Magic Touch — Partial Package",
  "Blissful Moments — Day of Coordination",
  "I'm not sure yet — help me choose",
];

const privatePartyPackages = [
  "Eternal Promise — Engagements",
  "Bachelor & Bachelorettes",
  "Anniversaries",
  "I'm not sure yet — help me choose",
];

type FormValues = {
  name: string;
  phone: string;
  email: string;
  eventType: string;
  servicePackage: string;
  eventDate: string;
  guestCount: string;
  message: string;
  website: string;
};

const initialValues: FormValues = {
  name: "",
  phone: "",
  email: "",
  eventType: "",
  servicePackage: "",
  eventDate: "",
  guestCount: "",
  message: "",
  website: "",
};

const inputClass =
  "w-full border-b border-charcoal/20 bg-transparent px-0 py-4 text-sm text-charcoal outline-none transition-colors placeholder:text-charcoal/40 focus:border-champagne";

const labelClass =
  "mb-1 block text-[10px] uppercase tracking-[0.18em] text-charcoal/65";

export default function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const availablePackages =
    values.eventType === "Wedding"
      ? weddingPackages
      : values.eventType === "Private Party"
        ? privatePartyPackages
        : [];

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((current) => ({
      ...current,
      [field]: value,
      ...(field === "eventType" ? { servicePackage: "" } : {}),
    }));

    if (status === "error") {
      setStatus("idle");
      setErrorMessage("");
    }
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const result = await response.json();

      if (!response.ok) {
        setStatus("error");
        setErrorMessage(
          result.message || "We couldn't send your enquiry. Please try again.",
        );
        return;
      }

      setStatus("success");
      setValues(initialValues);
    } catch {
      setStatus("error");
      setErrorMessage(
        "We couldn't connect to the enquiry service. Please try again.",
      );
    }
  }

  if (status === "success") {
    return (
      <div className="flex min-h-[460px] flex-col items-center justify-center bg-white px-8 py-16 text-center">
        <CheckCircle2 size={42} strokeWidth={1.2} className="text-champagne" />

        <p className="mt-7 text-[10px] uppercase tracking-[0.25em] text-muted-rose">
          Enquiry received
        </p>

        <h3 className="mt-4 font-serif text-4xl text-charcoal">Thank you.</h3>

        <p className="mt-5 max-w-sm text-sm leading-7 text-charcoal/65">
          Your enquiry has been submitted. We'll be in touch shortly to discuss
          your plans.
        </p>

        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-9 border-b border-charcoal pb-2 text-xs uppercase tracking-[0.17em] text-charcoal transition-colors hover:text-muted-rose"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-7 sm:p-10 lg:p-12">
      <div className="mb-12">
        <p className="mb-3 text-[10px] uppercase tracking-[0.23em] text-muted-rose">
          Your details
        </p>

        <h2 className="font-serif text-3xl text-charcoal sm:text-4xl">
          Tell us about yourself.
        </h2>
      </div>

      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Full name *
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
            value={values.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="Enter your name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            minLength={7}
            maxLength={30}
            value={values.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            placeholder="Enter your phone number"
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="email" className={labelClass}>
            Email address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            value={values.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="Enter your email address"
            className={inputClass}
          />
        </div>
      </div>

      <div className="mb-12 mt-16">
        <p className="mb-3 text-[10px] uppercase tracking-[0.23em] text-muted-rose">
          Your occasion
        </p>

        <h2 className="font-serif text-3xl text-charcoal sm:text-4xl">
          What are you planning?
        </h2>

        <p className="mt-3 text-sm leading-6 text-charcoal/60">
          Choose an event type to explore the services available.
        </p>
      </div>

      <fieldset>
        <legend className={labelClass}>Event type *</legend>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {["Wedding", "Private Party"].map((type) => {
            const selected = values.eventType === type;

            return (
              <label
                key={type}
                className={`flex cursor-pointer items-center gap-4 border px-5 py-5 transition-colors ${
                  selected
                    ? "border-champagne bg-[#F0EBE3]"
                    : "border-charcoal/15 hover:border-champagne/70"
                }`}
              >
                <input
                  type="radio"
                  name="eventType"
                  value={type}
                  required
                  checked={selected}
                  onChange={() => updateField("eventType", type)}
                  className="accent-[#B69A5A]"
                />

                <span className="font-serif text-xl text-charcoal">
                  {type === "Wedding" ? "Weddings" : "Private Parties"}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-9">
        <label htmlFor="servicePackage" className={labelClass}>
          Which service interests you?
        </label>

        <select
          id="servicePackage"
          name="servicePackage"
          disabled={!values.eventType}
          value={values.servicePackage}
          onChange={(e) => updateField("servicePackage", e.target.value)}
          className={`${inputClass} disabled:cursor-not-allowed disabled:opacity-40`}
        >
          <option value="">
            {values.eventType
              ? "Select a package"
              : "Choose an event type first"}
          </option>

          {availablePackages.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <p className="mt-3 text-xs leading-5 text-charcoal/50">
          Not sure which package is right? Choose the guidance option and we'll
          help you explore the possibilities.
        </p>
      </div>

      <div className="mt-12 grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <div>
          <label htmlFor="eventDate" className={labelClass}>
            Date of your event
          </label>
          <input
            id="eventDate"
            name="eventDate"
            type="date"
            value={values.eventDate}
            onChange={(e) => updateField("eventDate", e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="guestCount" className={labelClass}>
            Approximate number of guests
          </label>
          <input
            id="guestCount"
            name="guestCount"
            type="number"
            min="1"
            max="100000"
            value={values.guestCount}
            onChange={(e) => updateField("guestCount", e.target.value)}
            placeholder="e.g. 100"
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClass}>
            Tell us more about your plans *
          </label>

          <textarea
            id="message"
            name="message"
            required
            minLength={10}
            maxLength={3000}
            rows={5}
            value={values.message}
            onChange={(e) => updateField("message", e.target.value)}
            placeholder="Share your ideas, preferred location, or anything else you'd like us to know..."
            className={`${inputClass} resize-y`}
          />
        </div>
      </div>

      {/* Honeypot field for basic bot protection */}
      <div
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="mt-7 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {errorMessage}
        </p>
      )}

      <div className="mt-10 border-t border-charcoal/10 pt-8">
        <button
          type="submit"
          disabled={status === "loading"}
          className="group flex w-full items-center justify-center gap-4 bg-charcoal px-7 py-5 text-xs uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-muted-rose disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {status === "loading" ? (
            <>
              Sending enquiry
              <LoaderCircle size={17} className="animate-spin" />
            </>
          ) : (
            <>
              Send my enquiry
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </>
          )}
        </button>

        <p className="mt-5 text-xs leading-6 text-charcoal/50">
          Your enquiry will be sent directly to our team. We'll be in touch
          shortly.
        </p>
      </div>
    </form>
  );
}
