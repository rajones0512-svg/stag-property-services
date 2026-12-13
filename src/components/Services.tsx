import { business, verifiedPhone } from "@/config/business";

export function Services() {
  const phone = verifiedPhone();

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-cream-deep"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <h2
          id="services-heading"
          className="font-serif text-3xl text-ink sm:text-4xl"
        >
          {business.copy.servicesHeading}
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-bark">
          {business.copy.servicesIntro}
        </p>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {business.services.map((service) => (
            <li key={service.title} className="border-t-4 border-gold bg-cream px-5 py-6">
              <h3 className="font-serif text-2xl text-ink">{service.title}</h3>
              <p className="mt-3 leading-7 text-bark">{service.description}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-3xl text-sm leading-6 text-bark">
          {phone ? business.copy.servicesNoteByPhone : business.copy.servicesNote}
        </p>
      </div>
    </section>
  );
}
