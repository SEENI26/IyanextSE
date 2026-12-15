/**
 * About-page content.
 *
 * `background` and `journey` are intentionally empty: add your own verified
 * story (education, first projects, how IYANEXT started). Each section renders
 * only when it has content. Never add qualifications or awards that can't be
 * verified.
 */
export const about = {
  /** Optional portrait at /public/images/portrait.jpg (square, ≥ 800px). */
  portrait: null as string | null,

  intro: [
    "IYANEXT builds websites, business software and AI tools for businesses in India and worldwide. Each project starts with a task a customer or employee needs to complete.",
    "For a retailer, that might mean turning a WhatsApp chat into a quote. For a service business, it could mean giving customers a way to book a visit and get a reminder without waiting for a call.",
  ],

  /** Technical background: add verified details. */
  background: [] as string[],

  /** Freelance journey: add verified details. */
  journey: [] as string[],

  approach: [
    {
      title: "Start with a real example",
      body: "Walk through a recent enquiry or order. Identify where details get lost, where people wait and which steps need approval.",
    },
    {
      title: "Test the exceptions",
      body: "Check what happens when a payment fails, an order changes or a customer sends the same request twice.",
    },
    {
      title: "Keep people in control",
      body: "Let software handle routine updates. Route exceptions, discounts and sensitive replies to the right person for review.",
    },
    {
      title: "Clear communication",
      body: "Plain-language updates at every milestone, so you always know what's done, what's next and what needs your input.",
    },
  ],
};
