import { business } from "@/config/business";
import { Logo } from "@/components/Logo";

const links = [
  { href: "#pricing", label: "Pricing" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#service-area", label: "Service area" },
];

export function Header() {
  return (
    <header id="top" className="sticky top-0 z-50 w-full border-b border-gold bg-ink">
      <div className="mx-auto flex w-full max-w-6xl min-w-0 items-center justify-between gap-3 px-4 py-2 md:py-3">
        <a href="#top" className="flex min-w-0 items-center gap-2 sm:gap-3">
          <Logo
            priority
            sizes="(min-width: 768px) 64px, 48px"
            className="h-12 w-12 shrink-0 rounded-full ring-1 ring-gold sm:h-16 sm:w-16"
          />
          <span aria-hidden="true" className="min-w-0 overflow-hidden leading-tight">
            <span className="block truncate font-serif text-xl tracking-wide text-cream sm:text-2xl">
              STAG
            </span>
            <span className="mt-0.5 block whitespace-nowrap text-[11px] tracking-normal text-gold sm:text-sm sm:tracking-[0.14em]">
              PROPERTY SERVICES, LLC
            </span>
          </span>
        </a>
        <a
          href="#quote"
          className="inline-flex min-h-12 shrink-0 items-center rounded-md bg-gold-bright px-4 text-sm font-semibold text-ink md:hidden"
        >
          Free quote
        </a>
        <nav aria-label="Page" className="hidden min-w-0 items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 shrink-0 items-center px-3 text-sm font-semibold text-cream hover:text-gold-bright"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#quote"
            className="ml-1 inline-flex min-h-12 shrink-0 items-center rounded-md bg-gold-bright px-4 text-sm font-semibold text-ink"
          >
            {business.copy.primaryCta}
          </a>
        </nav>
      </div>
    </header>
  );
}
