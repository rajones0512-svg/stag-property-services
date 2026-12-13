import { business, minimumChargeLabel } from "@/config/business";
import { ContactActions } from "@/components/ContactActions";
import { Logo } from "@/components/Logo";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-ink text-cream"
      style={{
        backgroundImage:
          "radial-gradient(ellipse at 85% 10%, rgba(216, 179, 106, 0.16), transparent 42%)",
      }}
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
        <div>
          <p className="text-sm font-semibold tracking-[0.18em] text-gold uppercase">
            {business.copy.heroEyebrow}
          </p>
          <h1
            id="hero-heading"
            className="mt-4 max-w-3xl font-serif text-4xl leading-[1.12] text-cream sm:text-5xl lg:text-6xl"
          >
            {business.copy.heroHeadline}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-cream-muted sm:text-xl">
            {business.copy.heroSubheadline}
          </p>
          <div className="mt-8">
            <ContactActions layout="hero" />
          </div>
          <ul className="mt-6 flex flex-col gap-2 text-sm font-semibold text-cream sm:flex-row sm:flex-wrap sm:gap-x-5">
            <li>{minimumChargeLabel()}</li>
            <li>Free quotes</li>
            <li>Lawrence County, TN</li>
          </ul>
        </div>
        <div className="justify-self-center lg:justify-self-end">
          <Logo
            priority
            sizes="(min-width: 640px) 288px, 208px"
            className="h-52 w-52 rounded-full ring-1 ring-gold sm:h-72 sm:w-72"
          />
        </div>
      </div>
    </section>
  );
}
