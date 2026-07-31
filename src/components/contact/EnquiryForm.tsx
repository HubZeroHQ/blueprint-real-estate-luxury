"use client";

import { useId, useState } from "react";
import type { FormEvent } from "react";

import { Button } from "@/components/ui/Button";
import { site } from "@/config/site";
import { contact } from "@/content/contact";
import type { Residence } from "@/types/content";
import { cn } from "@/utils/cn";

interface EnquiryFormProps {
  residences: Residence[];
  /** Pre-selects a residence when the form is reached from its own page. */
  defaultResidence?: string;
  /** Overrides the recipient — a residence's own advisor, where there is one. */
  recipient?: string;
}

const fieldClass = cn(
  "w-full appearance-none border-0 border-b border-line bg-transparent",
  "py-3 text-body font-light text-primary placeholder:text-muted",
  "focus:border-primary focus:outline-none",
  "transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)]"
);

const labelClass = "block text-label uppercase text-muted";

/**
 * The enquiry form.
 *
 * This blueprint has no server, and a form that quietly discarded what it
 * collected — or showed a success message for a message nobody received —
 * would be dishonest about what it does. So the form does the one thing it
 * can do honestly: it composes the enquiry in the visitor's own email client,
 * addressed to a real mailbox, with everything they typed already written
 * out. The notice above it says so before they start.
 *
 * Everything else about it is a real form: labelled fields, native
 * validation, a described-by notice, and a status message that reports what
 * actually happened.
 */
export function EnquiryForm({
  residences,
  defaultResidence,
  recipient = site.contact.email,
}: EnquiryFormProps) {
  const fieldId = useId();
  const [opened, setOpened] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();

    const residence = value("residence");
    const subject = residence
      ? `Enquiry — ${residence}`
      : `Enquiry — ${value("interest")}`;

    const body = [
      `Name: ${value("name")}`,
      `Email: ${value("email")}`,
      value("phone") ? `Telephone: ${value("phone")}` : null,
      `Enquiry: ${value("interest")}`,
      residence ? `Residence: ${residence}` : null,
      "",
      value("message"),
    ]
      .filter((line) => line !== null)
      .join("\n");

    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setOpened(true);
  };

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-10">
      <p
        id={`${fieldId}-notice`}
        className="max-w-xl border-l border-accent pl-6 text-small leading-relaxed text-secondary"
      >
        {contact.formNotice}
      </p>

      <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor={`${fieldId}-name`}>
            Name
          </label>

          <input
            id={`${fieldId}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            aria-describedby={`${fieldId}-notice`}
            className={fieldClass}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor={`${fieldId}-email`}>
            Email
          </label>

          <input
            id={`${fieldId}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            className={fieldClass}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor={`${fieldId}-phone`}>
            Telephone <span className="normal-case">(optional)</span>
          </label>

          <input
            id={`${fieldId}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            className={fieldClass}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor={`${fieldId}-interest`}>
            Enquiry
          </label>

          <select
            id={`${fieldId}-interest`}
            name="interest"
            defaultValue={contact.enquiryTypes[0].label}
            className={cn(fieldClass, "pr-8")}
          >
            {contact.enquiryTypes.map((type) => (
              <option key={type.id} value={type.label}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor={`${fieldId}-residence`}>
            Residence <span className="normal-case">(optional)</span>
          </label>

          <select
            id={`${fieldId}-residence`}
            name="residence"
            defaultValue={defaultResidence ?? ""}
            className={cn(fieldClass, "pr-8")}
          >
            <option value="">No particular residence</option>

            {residences.map((residence) => (
              <option key={residence.slug} value={residence.name}>
                {residence.name}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor={`${fieldId}-message`}>
            Message
          </label>

          <textarea
            id={`${fieldId}-message`}
            name="message"
            rows={5}
            required
            placeholder="What you are looking for, and roughly when."
            className={cn(fieldClass, "resize-y")}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <Button type="submit">Compose enquiry</Button>

        <p aria-live="polite" className="text-small text-muted">
          {opened
            ? "Your email application should now be open with the enquiry ready to send."
            : contact.responseNote}
        </p>
      </div>
    </form>
  );
}
