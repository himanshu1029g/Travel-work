"use client";

import { useState, type FormEvent } from "react";
import { openWhatsApp } from "@/lib/whatsapp";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import {
  Field,
  fieldAria,
  inputClass,
  isValidPersonName,
  normaliseIndianMobile,
  sanitizePersonName,
  sanitizePhoneNumber,
} from "./fields";

type Errors = { name?: string; phone?: string; message?: string };

/** "Send enquiry" form on /contact/. Opens WhatsApp; nothing is stored. */
export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e: Errors = {};
    if (!name.trim()) e.name = "Please enter your name.";
    else if (!isValidPersonName(name)) e.name = "Use letters only for your name.";
    if (phone.trim() && !normaliseIndianMobile(phone)) e.phone = "Enter a valid 10-digit Indian mobile number.";
    if (!message.trim()) e.message = "Please write your question or trip details.";
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      document.getElementById(`c-${first}`)?.focus();
      return;
    }
    openWhatsApp(
      [
        "Hello Sakshi Taxi Service, I have an enquiry.",
        "",
        `Name: ${name.trim()}`,
        `Phone: ${phone.trim() || "-"}`,
        `Message: ${message.trim()}`,
      ].join("\n"),
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="c-name" label="Your name" error={errors.name}>
          <input
            {...fieldAria("c-name", errors.name)}
            type="text"
            autoComplete="name"
            className={inputClass}
            value={name}
            maxLength={80}
            onChange={(e) => {
              setName(sanitizePersonName(e.target.value));
              setErrors((x) => ({ ...x, name: undefined }));
            }}
          />
        </Field>
        <Field id="c-phone" label="Mobile number" optional error={errors.phone}>
          <input
            {...fieldAria("c-phone", errors.phone)}
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            className={inputClass}
            value={phone}
            onChange={(e) => {
              setPhone(sanitizePhoneNumber(e.target.value));
              setErrors((x) => ({ ...x, phone: undefined }));
            }}
          />
        </Field>
      </div>
      <Field id="c-message" label="Message" error={errors.message}>
        <textarea
          {...fieldAria("c-message", errors.message)}
          rows={4}
          className={`${inputClass} min-h-28 resize-y`}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            setErrors((x) => ({ ...x, message: undefined }));
          }}
        />
      </Field>
      <div>
        <button type="submit" className={buttonClass("whatsapp", "lg", "w-full sm:w-auto")}>
          <WhatsAppIcon className="size-5" /> Send enquiry on WhatsApp
        </button>
        <p className="mt-3 text-sm text-ink-muted">WhatsApp will open with your message ready. Just tap Send.</p>
      </div>
    </form>
  );
}
