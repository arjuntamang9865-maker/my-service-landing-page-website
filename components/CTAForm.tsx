"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";

type FormState = {
  fullName: string;
  email: string;
  whatsapp: string;
  businessName: string;
  website: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  fullName: "",
  email: "",
  whatsapp: "",
  businessName: "",
  website: "",
  message: ""
};

export function CTAForm() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const buttonLabel = isSubmitting ? "Submitting..." : "Book Free Consultation";

  function validate(values: FormState) {
    const nextErrors: FormErrors = {};

    if (!values.fullName.trim()) nextErrors.fullName = "Full name is required.";

    if (!values.email.trim()) {
      nextErrors.email = "Active email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!values.whatsapp.trim()) {
      nextErrors.whatsapp = "WhatsApp number is required.";
    } else if (!/^[+]?[\d\s()-]{7,}$/.test(values.whatsapp.trim())) {
      nextErrors.whatsapp = "Please enter a valid WhatsApp number.";
    }

    if (!values.businessName.trim()) {
      nextErrors.businessName = "Business name is required.";
    }

    if (values.website.trim()) {
      try {
        new URL(values.website.trim());
      } catch {
        nextErrors.website = "Please enter a valid website or Facebook URL.";
      }
    }

    return nextErrors;
  }

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((current) => ({ ...current, [name]: undefined }));
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      router.push("/thank-you");
    }, 900);
  }

  const fieldClass =
    "mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 text-base text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:ring-4 focus:ring-brand-100";

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div className="lg:sticky lg:top-24">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-600">
            Main Form
          </p>
          <h2 className="mt-3 font-[var(--font-fraunces)] text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Book your free consultation
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
            Share a few details about your business and we’ll use the call to
            map out a practical AI marketing direction for you.
          </p>
          <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-5">
            <p className="text-sm font-semibold text-slate-900">
              Trust first, always
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              We respect your privacy. No spam.
            </p>
          </div>
        </div>

        <div
          id="consultation-form"
          className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_24px_90px_rgba(15,23,42,0.06)] sm:p-8"
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Full Name
                </span>
                <input
                  className={fieldClass}
                  name="fullName"
                  placeholder="Enter your full name"
                  value={form.fullName}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.fullName)}
                />
                {errors.fullName ? (
                  <p className="mt-2 text-sm text-red-600">{errors.fullName}</p>
                ) : null}
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Active Email
                </span>
                <input
                  className={fieldClass}
                  type="email"
                  name="email"
                  placeholder="Enter an email you actively use"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email ? (
                  <p className="mt-2 text-sm text-red-600">{errors.email}</p>
                ) : null}
              </label>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  WhatsApp Number
                </span>
                <input
                  className={fieldClass}
                  name="whatsapp"
                  placeholder="Enter your WhatsApp number"
                  value={form.whatsapp}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.whatsapp)}
                />
                {errors.whatsapp ? (
                  <p className="mt-2 text-sm text-red-600">{errors.whatsapp}</p>
                ) : null}
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Business Name
                </span>
                <input
                  className={fieldClass}
                  name="businessName"
                  placeholder="Enter your business name"
                  value={form.businessName}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.businessName)}
                />
                {errors.businessName ? (
                  <p className="mt-2 text-sm text-red-600">
                    {errors.businessName}
                  </p>
                ) : null}
              </label>
            </div>

            <label className="block">
              <span className="text-sm font-medium text-slate-700">
                Website or Facebook URL
              </span>
              <input
                className={fieldClass}
                name="website"
                placeholder="Paste your website or Facebook page URL"
                value={form.website}
                onChange={handleChange}
                aria-invalid={Boolean(errors.website)}
              />
              {errors.website ? (
                <p className="mt-2 text-sm text-red-600">{errors.website}</p>
              ) : null}
            </label>

            <label className="block">
              <span className="text-sm font-medium text-slate-700">
                Anything You Want to Say
              </span>
              <textarea
                className={`${fieldClass} min-h-[140px] resize-y`}
                name="message"
                placeholder="Tell us about your business, marketing challenges, or anything you'd like us to know."
                value={form.message}
                onChange={handleChange}
              />
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center rounded-full bg-brand-600 px-6 py-4 text-base font-semibold text-white shadow-glow transition duration-200 hover:-translate-y-0.5 hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {buttonLabel}
            </button>

            <p className="text-center text-sm text-slate-500">
              We respect your privacy. No spam.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
