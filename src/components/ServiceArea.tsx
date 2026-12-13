import { business, serviceTowns, verifiedPhone } from "@/config/business";

export function ServiceArea() {
  const phone = verifiedPhone();
  const towns = serviceTowns();

  return (
    <section
      id="service-area"
      aria-labelledby="area-heading"
      className="bg-cream"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <h2 id="area-heading" className="font-serif text-3xl text-ink sm:text-4xl">
          {business.copy.areaHeading}
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-bark">
          {business.copy.areaLocal}
        </p>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-ink">
          {business.copy.areaLead}
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {towns.map((town) => (
            <li
              key={town.name}
              className="border-l-2 border-gold bg-cream-deep px-3 py-3 font-semibold text-ink"
            >
              {town.label}
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-3xl text-bark">
          {phone ? business.copy.areaUnsureByPhone : business.copy.areaUnsure}
        </p>
      </div>
    </section>
  );
}
