"use client";

import { useId, useState, type FormEvent } from "react";
import { business, serviceTowns, verifiedPhone } from "@/config/business";
import { prepareQuote, preferredContactOptions } from "@/lib/quote";

type Fields = {
  name: string;
  contact: string;
  town: string;
  otherTown: string;
  project: string;
  preferred: string;
};

const emptyFields: Fields = {
  name: "",
  contact: "",
  town: "",
  otherTown: "",
  project: "",
  preferred: "",
};

const fieldClass =
  "mt-2 w-full min-h-12 border border-ink/25 bg-cream px-3 py-3 text-base text-ink";

export function QuoteForm() {
  const baseId = useId();
  const towns = serviceTowns();
  const phone = verifiedPhone();
  const [fields, setFields] = useState<Fields>(emptyFields);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields | "preferred", string>>>({});
  const [summary, setSummary] = useState<string | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  async function copySummary(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
      const box = document.getElementById(`${baseId}-summary`);
      if (box instanceof HTMLTextAreaElement) {
        box.focus();
        box.select();
      }
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const town =
      fields.town === "other" ? fields.otherTown : fields.town;
    const result = prepareQuote({
      name: fields.name,
      contact: fields.contact,
      town,
      project: fields.project,
      preferred: fields.preferred,
    });

    if (!result.ok) {
      setSummary(null);
      setErrors({
        ...result.errors,
        otherTown:
          fields.town === "other" && result.errors.town
            ? "Enter your town or area in Lawrence County."
            : undefined,
      });
      const order = ["name", "contact", "town", "otherTown", "project", "preferred"] as const;
      const first = order.find((key) =>
        key === "otherTown"
          ? fields.town === "other" && result.errors.town
          : key === "town"
            ? result.errors.town && fields.town !== "other"
            : result.errors[key as keyof typeof result.errors],
      );
      const targetId =
        first === "preferred" ? `${baseId}-preferred` : first ? `${baseId}-${first}` : null;
      if (targetId) {
        document.getElementById(targetId)?.focus();
      }
      return;
    }

    setErrors({});
    setSummary(result.summary);
    setCopyState("idle");
    window.setTimeout(() => {
      const ready = document.getElementById(`${baseId}-ready`);
      ready?.focus();
    }, 0);
  }

  return (
    <section id="quote" aria-labelledby="quote-heading" className="bg-ink text-cream">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:py-20">
        <h2 id="quote-heading" className="font-serif text-3xl text-cream sm:text-4xl">
          {business.copy.quoteHeading}
        </h2>
        <p className="mt-4 text-lg leading-8 text-cream-muted">
          {phone ? business.copy.quoteIntroByPhone : business.copy.quoteIntro}
        </p>
        {phone ? (
          <p className="mt-4 text-lg">
            <a className="font-semibold text-gold-bright underline" href={`tel:${phone.e164}`}>
              Call or text {phone.display}
            </a>
          </p>
        ) : (
          <p className="mt-4 text-lg leading-8 text-cream">
            Prefer to talk it through?{" "}
            <a
              className="font-semibold text-gold-bright underline"
              href={business.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Message Ben on Facebook
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </p>
        )}

        <noscript>
          <p className="mt-6 border border-gold px-4 py-3 text-cream">
            The quote form needs JavaScript. Message {business.name} on{" "}
            <a className="underline" href={business.facebookUrl}>
              Facebook
            </a>{" "}
            to request a free quote.
          </p>
        </noscript>

        {summary ? (
          <div className="mt-8 bg-cream px-5 py-6 text-ink sm:px-8" aria-live="polite">
            <h3
              id={`${baseId}-ready`}
              tabIndex={-1}
              className="font-serif text-2xl text-ink"
            >
              Your quote summary is ready to send
            </h3>
            <p className="mt-3 leading-7 text-bark">
              Nothing was emailed or texted. Copy this summary, then send it
              on the Stag Property Services Facebook page. Paste it into a
              message. You can add a photo there if it helps.
            </p>
            <label className="mt-5 block text-sm font-semibold" htmlFor={`${baseId}-summary`}>
              Quote summary
            </label>
            <textarea
              id={`${baseId}-summary`}
              readOnly
              value={summary}
              rows={12}
              className="mt-2 w-full border border-ink/25 bg-cream px-3 py-3 font-mono text-sm leading-6 text-ink"
            />
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                className="inline-flex min-h-12 items-center justify-center rounded-md bg-ink px-5 font-semibold text-cream"
                onClick={() => copySummary(summary)}
              >
                {copyState === "copied" ? "Copied" : "Copy summary"}
              </button>
              <a
                className="inline-flex min-h-12 items-center justify-center rounded-md bg-gold-bright px-5 text-center font-semibold text-ink"
                href={business.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Send on Facebook
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <button
                type="button"
                className="inline-flex min-h-12 items-center justify-center rounded-md border border-ink px-5 font-semibold text-ink"
                onClick={() => {
                  setSummary(null);
                  setCopyState("idle");
                  window.setTimeout(() => {
                    document.getElementById("quote")?.scrollIntoView({ block: "start" });
                    document.getElementById(`${baseId}-name`)?.focus({ preventScroll: true });
                  }, 0);
                }}
              >
                Edit request
              </button>
            </div>
            <p role="status" className="mt-3 min-h-6 text-sm text-bark">
              {copyState === "copied"
                ? "Summary copied. Paste it into a Facebook message."
                : copyState === "failed"
                  ? "Clipboard access was blocked. Select the summary and copy it, then open Facebook."
                  : ""}
            </p>
          </div>
        ) : (
          <form
            className="mt-8 bg-cream px-5 py-6 text-ink sm:px-8"
            onSubmit={onSubmit}
            noValidate
          >
            <p className="text-sm text-bark">All fields are required.</p>

            <div className="mt-5">
              <label className="block text-sm font-semibold" htmlFor={`${baseId}-name`}>
                Name
              </label>
              <input
                id={`${baseId}-name`}
                name="name"
                autoComplete="name"
                value={fields.name}
                onChange={(event) => update("name", event.target.value)}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? `${baseId}-name-error` : undefined}
                className={fieldClass}
                maxLength={80}
                required
              />
              {errors.name ? (
                <p id={`${baseId}-name-error`} className="mt-2 text-sm text-brick">
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div className="mt-5">
              <label className="block text-sm font-semibold" htmlFor={`${baseId}-contact`}>
                Phone or email
              </label>
              <input
                id={`${baseId}-contact`}
                name="contact"
                autoComplete="on"
                inputMode="text"
                value={fields.contact}
                onChange={(event) => update("contact", event.target.value)}
                aria-invalid={errors.contact ? true : undefined}
                aria-describedby={errors.contact ? `${baseId}-contact-error` : undefined}
                className={fieldClass}
                maxLength={120}
                required
              />
              {errors.contact ? (
                <p id={`${baseId}-contact-error`} className="mt-2 text-sm text-brick">
                  {errors.contact}
                </p>
              ) : null}
            </div>

            <div className="mt-5">
              <label className="block text-sm font-semibold" htmlFor={`${baseId}-town`}>
                Town or area in Lawrence County
              </label>
              <select
                id={`${baseId}-town`}
                name="town"
                value={fields.town}
                onChange={(event) => update("town", event.target.value)}
                aria-invalid={errors.town ? true : undefined}
                aria-describedby={errors.town ? `${baseId}-town-error` : undefined}
                className={fieldClass}
                required
              >
                <option value="">Select a town</option>
                {towns.map((town) => (
                  <option key={town.name} value={town.name}>
                    {town.label}
                  </option>
                ))}
                <option value="other">Other area in Lawrence County</option>
              </select>
              {errors.town && fields.town !== "other" ? (
                <p id={`${baseId}-town-error`} className="mt-2 text-sm text-brick">
                  {errors.town}
                </p>
              ) : null}
            </div>

            {fields.town === "other" ? (
              <div className="mt-5">
                <label className="block text-sm font-semibold" htmlFor={`${baseId}-otherTown`}>
                  Which area?
                </label>
                <input
                  id={`${baseId}-otherTown`}
                  name="otherTown"
                  value={fields.otherTown}
                  onChange={(event) => update("otherTown", event.target.value)}
                  aria-invalid={errors.otherTown ? true : undefined}
                  aria-describedby={
                    errors.otherTown ? `${baseId}-otherTown-error` : undefined
                  }
                  className={fieldClass}
                  maxLength={80}
                  required
                />
                {errors.otherTown ? (
                  <p id={`${baseId}-otherTown-error`} className="mt-2 text-sm text-brick">
                    {errors.otherTown}
                  </p>
                ) : null}
              </div>
            ) : null}

            <div className="mt-5">
              <label className="block text-sm font-semibold" htmlFor={`${baseId}-project`}>
                Project description
              </label>
              <textarea
                id={`${baseId}-project`}
                name="project"
                value={fields.project}
                onChange={(event) => update("project", event.target.value)}
                aria-invalid={errors.project ? true : undefined}
                aria-describedby={errors.project ? `${baseId}-project-error` : undefined}
                className={`${fieldClass} min-h-32`}
                rows={5}
                maxLength={2000}
                required
              />
              {errors.project ? (
                <p id={`${baseId}-project-error`} className="mt-2 text-sm text-brick">
                  {errors.project}
                </p>
              ) : null}
            </div>

            <fieldset
              id={`${baseId}-preferred`}
              tabIndex={-1}
              className="mt-5"
              aria-invalid={errors.preferred ? true : undefined}
              aria-describedby={errors.preferred ? `${baseId}-preferred-error` : undefined}
            >
              <legend className="text-sm font-semibold">Preferred contact method</legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {preferredContactOptions.map((option) => (
                  <label
                    key={option.value}
                    className="flex min-h-12 cursor-pointer items-center gap-3 border border-ink/25 px-3"
                  >
                    <input
                      type="radio"
                      name="preferred"
                      value={option.value}
                      checked={fields.preferred === option.value}
                      onChange={() => update("preferred", option.value)}
                      className="h-4 w-4 accent-ink"
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </div>
              {errors.preferred ? (
                <p id={`${baseId}-preferred-error`} className="mt-2 text-sm text-brick">
                  {errors.preferred}
                </p>
              ) : null}
            </fieldset>

            <button
              type="submit"
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-ink px-5 font-semibold text-cream sm:w-auto"
            >
              Prepare my quote summary
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
