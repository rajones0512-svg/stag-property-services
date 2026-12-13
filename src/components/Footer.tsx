import {
  business,
  verifiedEmail,
  verifiedPhone,
} from "@/config/business";
import { Logo } from "@/components/Logo";

export function Footer() {
  const phone = verifiedPhone();
  const email = verifiedEmail();

  return (
    <footer className="border-t border-gold bg-ink text-cream">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Logo
            sizes="72px"
            className="h-[4.5rem] w-[4.5rem] shrink-0 rounded-full ring-1 ring-gold"
          />
          <div>
            <p className="font-serif text-xl text-cream">{business.name}</p>
            <p className="mt-1 max-w-sm text-sm leading-6 text-cream-muted">
              {business.copy.footerTagline}
            </p>
          </div>
        </div>
        <div className="text-sm leading-7">
          <p>
            Owner: <span className="text-cream">{business.owner}</span>
          </p>
          <p>Lawrence County, TN, Lawrenceburg area</p>
          {phone ? (
            <p>
              <a className="font-semibold text-gold-bright underline" href={`tel:${phone.e164}`}>
                {phone.display}
              </a>
            </p>
          ) : null}
          {email ? (
            <p>
              <a className="font-semibold text-gold-bright underline" href={`mailto:${email}`}>
                {email}
              </a>
            </p>
          ) : null}
          <p>
            <a
              className="font-semibold text-gold-bright underline"
              href={business.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Stag Property Services on Facebook
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-gold/40 px-4 py-4 text-center text-sm text-cream-muted">
        © 2026 {business.name}
      </div>
    </footer>
  );
}
