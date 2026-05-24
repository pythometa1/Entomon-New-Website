"use client";

import emailjs from "@emailjs/browser";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { SERVICES } from "@/data/loader";
import { SITE } from "@/data/site";

interface BookingFormProps {
  defaultService?: string;
  defaultLocality?: string;
  variant?: "card" | "inline";
}

export function BookingForm({
  defaultService = "",
  defaultLocality = "",
  variant = "card",
}: BookingFormProps) {
  const router = useRouter();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setError(null);

    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot — bots tend to fill every field; humans can't see this one.
    if (data.get("website")) {
      setSending(false);
      router.push("/thank-you");
      return;
    }

    const params = {
      user_name: data.get("name"),
      user_tal: data.get("phone"),
      user_selectService: data.get("service"),
      user_texr: data.get("address"),
      user_establishmentType: data.get("establishment") ?? "Residential",
    };

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setError(
        "Form is not yet configured. Please call us directly at " +
          SITE.phoneDisplay
      );
      setSending(false);
      return;
    }

    try {
      await emailjs.send(serviceId, templateId, params, { publicKey });
      router.push("/thank-you");
    } catch (err) {
      console.error(err);
      setError(
        `Could not send the message. Please call ${SITE.phoneDisplay} or WhatsApp us directly.`
      );
      setSending(false);
    }
  };

  const wrapperClass =
    variant === "card"
      ? "bg-white border border-brand-100 rounded-lg shadow-primary p-5"
      : "bg-brand-50/50 border border-brand-100 rounded-lg p-5";

  return (
    <form onSubmit={onSubmit} className={`flex flex-col gap-3 ${wrapperClass}`}>
      <h2 className="font-primary text-xl font-bold text-brand-700 text-center">
        Get a <span className="text-white bg-brand-500 px-2 py-0.5 rounded">Free Quote</span>
      </h2>

      <div>
        <label className="block text-sm font-semibold text-body">
          Name <span className="text-red-600">*</span>
        </label>
        <input
          required
          name="name"
          autoComplete="name"
          className="mt-1 w-full px-3 py-2 border border-brand-100 rounded-md focus:outline-none focus:border-brand-500"
          placeholder="Your name"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-body">
          Phone <span className="text-red-600">*</span>
        </label>
        <input
          required
          type="tel"
          name="phone"
          autoComplete="tel"
          inputMode="numeric"
          pattern="[0-9+\- ]{7,}"
          className="mt-1 w-full px-3 py-2 border border-brand-100 rounded-md focus:outline-none focus:border-brand-500"
          placeholder="Your phone number"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-body">
          Service <span className="text-red-600">*</span>
        </label>
        <select
          required
          name="service"
          defaultValue={defaultService}
          className="mt-1 w-full px-3 py-2 border border-brand-100 rounded-md focus:outline-none focus:border-brand-500 bg-white"
        >
          <option value="">Select a service...</option>
          {SERVICES.map((s) => (
            <option key={s.slug} value={s.name}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold text-body">
          Address / Locality <span className="text-red-600">*</span>
        </label>
        <input
          required
          name="address"
          defaultValue={defaultLocality}
          autoComplete="street-address"
          className="mt-1 w-full px-3 py-2 border border-brand-100 rounded-md focus:outline-none focus:border-brand-500"
          placeholder={`e.g. ${defaultLocality || "Baner, Pune 411045"}`}
        />
      </div>

      <fieldset>
        <legend className="block text-sm font-semibold text-body mb-1">
          Property type
        </legend>
        <div className="flex gap-4 text-sm">
          <label className="inline-flex items-center gap-2">
            <input
              type="radio"
              name="establishment"
              value="Residential"
              defaultChecked
            />
            Residential
          </label>
          <label className="inline-flex items-center gap-2">
            <input type="radio" name="establishment" value="Commercial" />
            Commercial
          </label>
        </div>
      </fieldset>

      {/* Honeypot — visually hidden, not in the tab order */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="hidden"
      />

      <button
        type="submit"
        disabled={sending}
        className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-md bg-brand-500 px-4 py-3 font-semibold text-white shadow-primary hover:bg-brand-700 disabled:opacity-60 transition"
      >
        {sending ? (
          <>
            <Loader2 size={18} className="animate-spin" /> Sending...
          </>
        ) : (
          "Get my free quote"
        )}
      </button>

      {error ? (
        <p className="text-xs text-red-600 text-center">{error}</p>
      ) : null}

      <p className="text-[10px] text-body/50 text-center">
        By submitting you agree to be contacted by Entomon at the number above.
      </p>
    </form>
  );
}
