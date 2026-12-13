import { business, verifiedEmail, verifiedPhone } from "@/config/business";

const goldButton =
  "inline-flex min-h-12 items-center justify-center rounded-md bg-gold-bright px-5 text-center text-base font-semibold text-ink hover:bg-gold";

const outlineButton =
  "inline-flex min-h-12 items-center justify-center rounded-md border border-cream px-5 text-center text-base font-semibold text-cream hover:border-gold-bright hover:text-gold-bright";

type ContactActionsProps = {
  layout: "hero" | "bar";
};

export function ContactActions({ layout }: ContactActionsProps) {
  const phone = verifiedPhone();
  const email = verifiedEmail();
  const external = {
    target: "_blank" as const,
    rel: "noopener noreferrer",
  };

  if (layout === "bar") {
    return (
      <div className="grid grid-cols-2 gap-2">
        {phone ? (
          <>
            <a className={goldButton} href={`tel:${phone.e164}`}>
              {business.copy.callCta}
              <span className="sr-only"> {phone.display}</span>
            </a>
            <a className={outlineButton} href={`sms:${phone.e164}`}>
              {business.copy.textCta}
              <span className="sr-only"> {phone.display}</span>
            </a>
          </>
        ) : (
          <>
            <a className={goldButton} href="#quote">
              Free quote
            </a>
            <a className={outlineButton} href={business.facebookUrl} {...external}>
              Facebook
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      {phone ? (
        <>
          <a className={`${goldButton} w-full sm:w-auto`} href={`tel:${phone.e164}`}>
            {business.copy.callCta} {phone.display}
          </a>
          <a className={`${outlineButton} w-full sm:w-auto`} href={`sms:${phone.e164}`}>
            {business.copy.textCta} {phone.display}
          </a>
        </>
      ) : null}
      <a className={`${goldButton} w-full sm:w-auto`} href="#quote">
        {business.copy.primaryCta}
      </a>
      <a
        className={`${outlineButton} w-full sm:w-auto`}
        href={business.facebookUrl}
        {...external}
      >
        {business.copy.facebookCta}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      {email ? (
        <a className={`${outlineButton} w-full sm:w-auto`} href={`mailto:${email}`}>
          Email {email}
        </a>
      ) : null}
    </div>
  );
}
