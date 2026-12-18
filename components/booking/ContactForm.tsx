"use client";

import { useState, type FormEvent } from "react";
import { ShieldCheck } from "lucide-react";
import { openWhatsApp } from "@/lib/whatsapp";
import { site } from "@/data/site";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import {
  Field,
  dismissKeyboardOnEnter,
  fieldAria,
  focusField,
  inputClass,
  isValidPersonName,
  normaliseIndianMobile,
  sanitizePersonName,
  sanitizePhoneNumber,
} from "./fields";

type Errors = { name?: string; phone?: string; message?: string };

const topics = ["General question", "Outstation trip", "Airport transfer", "Fare quote"] as const;
type Topic = (typeof topics)[number];

const MAX_MESSAGE = 1000;

/** "Send enquiry" form on /contact/. Opens WhatsApp; nothing is stored. */
export function ContactForm() {
  const [topic, setTopic] = useState<Topic>(topics[0]);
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
      focusField(document.getElementById(`c-${first}`));
      return;
    }
    openWhatsApp(
      [
        `Hello ${site.name}, I have an enquiry.`,
        "",
        `Topic: ${topic}`,
        `Name: ${name.trim()}`,
        `Phone: ${phone.trim() || "-"}`,
        `Message: ${message.trim()}`,
      ].join("\n"),
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Send an enquiry" className="space-y-4">
      <fieldset className="min-w-0">
        <legend className="mb-1.5 text-sm font-semibold text-asphalt">What is it about?</legend>
        <div className="flex flex-wrap gap-2">
          {topics.map((t) => {
            const id = `c-topic-${t.replace(/\s+/g, "-").toLowerCase()}`;
            return (
              <div key={t}>
                <input
                  type="radio"
                  id={id}
                  name="c-topic"
                  value={t}
                  checked={topic === t}
                  onChange={() => setTopic(t)}
                  className="peer sr-only"
                />
                <label
                  htmlFor={id}
                  className="inline-flex min-h-11 cursor-pointer items-center rounded-full border-[1.5px] border-paper-2 bg-milestone px-4 text-sm font-semibold text-ink-muted transition-[background-color,border-color,color] duration-150 hover:border-asphalt-3/40 hover:text-asphalt peer-checked:border-asphalt peer-checked:bg-asphalt peer-checked:text-paper peer-checked:hover:text-paper peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sign"
                >
                  {t}
                </label>
              </div>
            );
          })}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="c-name" label="Your name" error={errors.name}>
          <input
            {...fieldAria("c-name", errors.name)}
            type="text"
            autoComplete="name"
            autoCapitalize="words"
            enterKeyHint="done"
            onKeyDown={dismissKeyboardOnEnter}
            placeholder="Full name"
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
            enterKeyHint="done"
            onKeyDown={dismissKeyboardOnEnter}
            placeholder="98765 43210"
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
          maxLength={MAX_MESSAGE}
          placeholder="Where from, where to, date and number of people. Or just ask your question."
          className={`${inputClass} min-h-28 resize-y`}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            setErrors((x) => ({ ...x, message: undefined }));
          }}
        />
      </Field>

      <div className="flex flex-col gap-3 border-t border-paper-2 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-sm text-ink-muted">
          <ShieldCheck className="size-4 shrink-0 text-sign" aria-hidden="true" />
          WhatsApp opens with your message ready. Just tap Send.
        </p>
        <button
          type="submit"
          className={buttonClass(
            "whatsapp",
            "md",
            "w-full whitespace-nowrap shadow-[0_8px_20px_-8px_rgb(37_211_102/0.7)] hover:-translate-y-px sm:w-auto",
          )}
        >
          <WhatsAppIcon className="size-5" /> Send on WhatsApp
        </button>
      </div>
    </form>
  );
}
