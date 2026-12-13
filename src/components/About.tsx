import { business, verifiedPhone } from "@/config/business";
import { Logo } from "@/components/Logo";

export function About() {
  const phone = verifiedPhone();

  return (
    <section id="about" aria-labelledby="about-heading" className="bg-ink text-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 sm:py-20 lg:grid-cols-[12rem_minmax(0,1fr)]">
        <Logo
          sizes="176px"
          className="h-40 w-40 rounded-full ring-1 ring-gold sm:h-44 sm:w-44"
        />
        <div>
          <h2 id="about-heading" className="font-serif text-3xl text-cream sm:text-4xl">
            {business.copy.aboutHeading}
          </h2>
          <blockquote className="mt-5 border-l-2 border-gold pl-4">
            <p className="text-lg leading-8 text-cream">{business.copy.aboutLead}</p>
            <p className="mt-4 text-lg leading-8 text-cream-muted">
              {business.copy.aboutBody}
            </p>
          </blockquote>
          <p className="mt-5 text-lg leading-8 text-cream">
            {phone ? business.copy.aboutQuoteByPhone : business.copy.aboutQuote}
          </p>
        </div>
      </div>
    </section>
  );
}
