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
    "I'm Seenivasan Iyappan, an independent developer and digital solutions specialist focused on building practical, reliable and growth-oriented digital products for businesses in India and worldwide.",
    "IYANEXT is my independent practice. I work across websites, custom software, AI and business automation, digital marketing and software testing, so one person can take a project from idea to launch and keep it working afterwards.",
  ],

  /** Technical background: add verified details. */
  background: [] as string[],

  /** Freelance journey: add verified details. */
  journey: [] as string[],

  approach: [
    {
      title: "One person, start to finish",
      body: "You work directly with the person who plans, designs, builds and tests your project. No hand-offs, no account managers.",
    },
    {
      title: "Development and QA together",
      body: "Quality checks are part of the build, not an afterthought. Features are tested before you see them.",
    },
    {
      title: "Built for the business, not the portfolio",
      body: "Every decision is weighed against what helps your customers and your team. Practical and reliable beats clever.",
    },
    {
      title: "Clear communication",
      body: "Plain-language updates at every milestone, so you always know what's done, what's next and what needs your input.",
    },
  ],
};
