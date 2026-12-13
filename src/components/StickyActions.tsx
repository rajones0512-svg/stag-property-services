import { ContactActions } from "@/components/ContactActions";

export function StickyActions() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gold bg-ink p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden">
      <ContactActions layout="bar" />
    </div>
  );
}
