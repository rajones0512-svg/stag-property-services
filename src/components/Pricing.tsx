import { business, minimumChargeLabel, verifiedPhone } from "@/config/business";

export function Pricing() {
  const phone = verifiedPhone();

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <div className="border-2 border-dashed border-gold bg-ink px-5 py-8 text-cream sm:px-10 sm:py-12">
          <p className="text-sm font-semibold tracking-[0.18em] text-gold uppercase">
            Licensed handyman
          </p>
          <h2
            id="pricing-heading"
            className="mt-3 font-serif text-3xl text-cream sm:text-4xl"
          >
            {business.copy.pricingHeading}
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-cream-muted">
            {business.copy.pricingIntro}
          </p>
          <p className="mt-8 font-serif text-6xl leading-none text-gold-bright sm:text-7xl">
            ${business.minimumServiceChargeUsd}
          </p>
          <p className="mt-3 text-xl text-cream">minimum service charge</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            <li className="border border-gold/50 px-4 py-4">
              <p className="font-semibold text-gold-bright">
                {phone
                  ? business.copy.pricingFreeQuotesByPhone
                  : business.copy.pricingFreeQuotes}
              </p>
              <p className="mt-2 text-cream-muted">{minimumChargeLabel()}.</p>
            </li>
            <li className="border border-gold/50 px-4 py-4">
              <p className="font-semibold text-cream">Before any work starts</p>
              <p className="mt-2 text-cream-muted">
                {business.copy.pricingBeforeWork}
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
