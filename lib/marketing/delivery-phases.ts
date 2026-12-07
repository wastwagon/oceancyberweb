/**
 * Single source for the four delivery phases — homepage (SaProcessSection),
 * creative theme (CaProcessSection), and /how-we-work.
 */
export type DeliveryPhase = {
  step: number;
  title: string;
  body: string;
  bullets: readonly string[];
};

export const deliveryPhases: readonly DeliveryPhase[] = [
  {
    step: 1,
    title: "Agree the scope",
    body: "You share pages, payments, and your launch date. We confirm what is included — and what is not — before you sign.",
    bullets: ["Written quote in Ghana cedis", "Domain and hosting listed separately", "Clear payment stages"],
  },
  {
    step: 2,
    title: "Design for the phone first",
    body: "When design is in scope, we start with phone screens so the site works for customers on mobile data.",
    bullets: ["Brand and page layouts", "Clickable previews to review", "Approved designs before build"],
  },
  {
    step: 3,
    title: "Build and connect payments",
    body: "We build in stages with preview links you can share. Paystack, Mobile Money, and hosting go in during the same project.",
    bullets: ["Stage demos you can open", "Paystack / MoMo when needed", "Preview before go-live"],
  },
  {
    step: 4,
    title: "Test and launch",
    body: "We test on real phones, fix launch blockers, and hand over access with the support window in your package.",
    bullets: ["Tested on real phones", "Search titles and descriptions set", "Support window included"],
  },
];
