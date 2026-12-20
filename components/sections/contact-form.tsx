"use client";

import { useState, type FormEvent } from "react";
import {
  buildWhatsAppMessage,
  emptyContact,
  fieldOrder,
  messageLimit,
  validateContact,
  validateField,
  type ContactErrors,
  type ContactField,
  type ContactValues,
} from "@/lib/contact-form";
import { serviceOptions, site } from "@/lib/site";
import { Check, WhatsAppIcon } from "../ui/icons";

const fieldClass =
  "w-full rounded-2xl border border-line bg-white px-4 py-3.5 text-[15px] text-ink outline-none transition-[border-color,box-shadow] placeholder:text-ink-3 focus:border-brand focus:shadow-[0_0_0_4px_rgb(242_84_27/0.15)] aria-[invalid=true]:border-red-400 aria-[invalid=true]:focus:shadow-[0_0_0_4px_rgb(248_113_113/0.18)]";

type TextField = Exclude<ContactField, "services">;

type InputConfig = {
  field: TextField;
  label: string;
  placeholder: string;
  type?: string;
  autoComplete: string;
  inputMode?: "email" | "tel" | "text";
};

const nameInput: InputConfig = { field: "name", label: "Your name", placeholder: "Your name", autoComplete: "name" };
const companyInput: InputConfig = { field: "company", label: "Business or website, optional", placeholder: "Business or website (optional)", autoComplete: "organization" };
const emailInput: InputConfig = { field: "email", label: "Email", placeholder: "Email", type: "email", autoComplete: "email", inputMode: "email" };
const phoneInput: InputConfig = { field: "phone", label: "WhatsApp number, optional", placeholder: "WhatsApp number (optional)", type: "tel", autoComplete: "tel", inputMode: "tel" };

function FieldError({ message, id }: { message?: string; id: string }) {
  if (!message) {
    return null;
  }

  return (
    <p id={id} role="alert" className="mt-1.5 text-xs text-red-500">
      {message}
    </p>
  );
}

function ServiceChip({ label, checked, onToggle }: { label: string; checked: boolean; onToggle: () => void }) {
  const tone = checked ? "border-brand bg-brand text-white" : "border-line bg-white text-ink-2 hover:border-ink/40";

  return (
    <label className={`cursor-pointer rounded-full border px-3.5 py-2 text-[13px] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand ${tone}`}>
      <input type="checkbox" className="sr-only" checked={checked} onChange={onToggle} />
      {label}
    </label>
  );
}

function Sent({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 text-center">
      <span className="grid size-14 place-items-center rounded-full bg-brand-50 text-brand">
        <Check className="size-6" />
      </span>
      <h3 className="font-display text-2xl font-medium tracking-[-0.02em]">Your message is ready in WhatsApp</h3>
      <p className="max-w-[38ch] text-[15px] text-ink-2">
        We filled in your details as a WhatsApp message to {site.phone}. Tap send in WhatsApp and our team will reply there.
      </p>
      <button type="button" onClick={onReset} className="text-sm font-medium text-brand">
        Write another message
      </button>
    </div>
  );
}

export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(emptyContact);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [sent, setSent] = useState(false);
  const length = values.message.trim().length;
  const counterTone = length > messageLimit ? "text-red-500" : "text-ink-3";

  const recheck = (field: ContactField, next: ContactValues) => {
    if (!touched[field]) {
      return;
    }

    setErrors((current) => ({ ...current, [field]: validateField(field, next) }));
  };

  const update = (field: TextField, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    recheck(field, next);
  };

  const blur = (field: ContactField) => {
    setTouched((current) => ({ ...current, [field]: true }));
    setErrors((current) => ({ ...current, [field]: validateField(field, values) }));
  };

  const toggle = (option: string) => {
    const services = values.services.includes(option) ? values.services.filter((item) => item !== option) : [...values.services, option];
    const next = { ...values, services };
    setValues(next);
    setTouched((current) => ({ ...current, services: true }));
    setErrors((current) => ({ ...current, services: validateField("services", next) }));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    setTouched(Object.fromEntries(fieldOrder.map((field) => [field, true])));

    const first = fieldOrder.find((field) => found[field]);

    if (first) {
      document.getElementById(first === "services" ? "services-legend" : first)?.focus();
      return;
    }

    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(buildWhatsAppMessage(values))}`;
    const opened = window.open(url, "_blank");

    if (!opened) {
      window.location.href = url;
      return;
    }

    opened.opener = null;
    setSent(true);
  };

  const reset = () => {
    setValues(emptyContact);
    setErrors({});
    setTouched({});
    setSent(false);
  };

  const renderInput = ({ field, label, placeholder, type = "text", autoComplete, inputMode = "text" }: InputConfig) => (
    <div>
      <label htmlFor={field} className="sr-only">
        {label}
      </label>
      <input
        id={field}
        name={field}
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={values[field]}
        onChange={(event) => update(field, event.target.value)}
        onBlur={() => blur(field)}
        aria-invalid={Boolean(errors[field])}
        aria-describedby={`${field}-error`}
        className={fieldClass}
      />
      <FieldError id={`${field}-error`} message={errors[field]} />
    </div>
  );

  if (sent) {
    return <Sent onReset={reset} />;
  }

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {renderInput(nameInput)}
        {renderInput(companyInput)}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {renderInput(emailInput)}
        {renderInput(phoneInput)}
      </div>
      <fieldset aria-describedby="services-error">
        <legend id="services-legend" tabIndex={-1} className="mb-2.5 text-[13px] text-ink-2 outline-none">
          What do you need help with?
        </legend>
        <div className="flex flex-wrap gap-2">
          {serviceOptions.map((option) => (
            <ServiceChip key={option} label={option} checked={values.services.includes(option)} onToggle={() => toggle(option)} />
          ))}
        </div>
        <FieldError id="services-error" message={errors.services} />
      </fieldset>
      <div>
        <label htmlFor="message" className="sr-only">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          maxLength={messageLimit + 200}
          placeholder="Tell us about your brand and goals"
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          onBlur={() => blur("message")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby="message-error message-count"
          className={`${fieldClass} resize-y`}
        />
        <div className="mt-1.5 flex items-start justify-between gap-4">
          <FieldError id="message-error" message={errors.message} />
          <span id="message-count" className={`ml-auto text-xs tabular-nums ${counterTone}`}>
            {length} / {messageLimit}
          </span>
        </div>
      </div>
      <button type="submit" className="btn-primary mt-1 w-full py-4">
        <WhatsAppIcon className="size-5" />
        Send on WhatsApp
      </button>
      <p className="text-center text-xs text-ink-3">Opens WhatsApp with your details filled in. Nothing is stored on this site.</p>
    </form>
  );
}
