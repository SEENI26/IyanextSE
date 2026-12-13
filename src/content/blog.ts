/**
 * Blog posts.
 *
 * Bodies are Markdown (GitHub-flavoured) so the same format can move into the
 * database in Phase 5 and be edited from the admin dashboard in Phase 6.
 * Raw HTML in Markdown is NOT rendered (react-markdown default), which keeps
 * admin-authored content safe from script injection.
 *
 * Unpublished posts are drafts written for review. Drafts render in
 * development with a "Draft" banner and are hidden (404, not in sitemap) in
 * production. Set `status: "published"` and a real `publishedAt` once approved.
 */

export const BLOG_CATEGORIES = [
  { slug: "website-development", name: "Website Development" },
  { slug: "ai-automation", name: "AI & Automation" },
  { slug: "digital-marketing", name: "Digital Marketing" },
  { slug: "software-engineering", name: "Software Engineering" },
  { slug: "qa-automation", name: "QA Automation" },
] as const;

export type CategorySlug = (typeof BLOG_CATEGORIES)[number]["slug"];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: CategorySlug;
  tags: string[];
  author: string;
  status: "draft" | "published";
  publishedAt: string | null; // ISO date
  updatedAt?: string;
  featured?: boolean;
  art: "web" | "automation" | "qa" | "growth" | "software";
  body: string;
};

export const posts: Post[] = [
  {
    slug: "website-brief-for-a-quote",
    title: "How to write a website brief for a quote",
    excerpt: "Use this sample brief to describe your customers, pages, integrations and launch needs so you can compare website proposals on the same terms.",
    category: "website-development",
    tags: ["Website planning", "Enquiries"],
    author: "IYANEXT",
    status: "published",
    publishedAt: "2026-12-13",
    featured: true,
    art: "web",
    body: `
A website brief should describe what visitors need to do, what happens after they do it and who will maintain the site. Start with one real customer request. A developer can use it to spot work that a list of pages might miss.

## What does a useful brief look like?

Imagine a computer shop that sells custom PCs. Here is a brief the owner could send to two developers.

> A buyer should be able to compare three PC builds on a phone and request a quote for one of them. Show the selected build on the enquiry form. Send the request to our sales inbox with the build name and a way to contact the buyer. Our shop manager needs to change the parts list each week.

That last sentence affects the quote. If the manager needs to edit listings independently, the proposal should include an editing tool and a walkthrough.

## What should you send with the brief?

- **Audience.** Describe the buyer and the question they usually ask first.
- **Content.** List the pages, photos and product details you have. Identify who will supply anything missing.
- **Connections.** Name the inbox, calendar or sales system that should receive each request.
- **Launch.** Mention any existing website, pages that need to keep their addresses and a target date.

## How do you compare proposals?

Ask each developer to explain how they will test the example journey. Check whether the quote includes content entry, mobile testing, hosting and support after launch. Separate recurring costs from the initial build.

If your brief includes a form, use this [enquiry form checklist](/blog/test-website-enquiry-form) before approving the site. You can also [send your brief to IYANEXT](/contact).
`,
  },
  {
    slug: "ai-agent-for-customer-enquiries",
    title: "How to use an AI agent for customer enquiries",
    excerpt: "Follow a sample quote request from inbox to draft reply. Decide which steps need AI, which can use simple rules and when a person should take over.",
    category: "ai-automation",
    tags: ["AI agents", "Enquiries"],
    author: "IYANEXT",
    status: "published",
    publishedAt: "2026-12-13",
    art: "automation",
    body: `
Start with a draft-only workflow. An AI agent can read an enquiry, identify missing information and suggest a reply. Give a team member responsibility for checking the draft and sending it.

## When is a simple rule enough?

If a visitor chooses “Sales” on a form, a rule can forward that request to the sales inbox. AI becomes useful when someone writes a free-form message that needs interpretation.

Consider this example from a packaging supplier’s inbox.

> We need 500 boxes for a new range of mugs. Can you deliver next Friday?

The quantity and product are clear. The box dimensions, delivery location and exact date still need confirmation.

## What should the agent draft?

A useful first reply might read like this.

> Thanks for asking about 500 mug boxes. Could you share the packed dimensions of one mug, the delivery postcode and the date you need the boxes? We’ll check availability and delivery options before quoting.

The draft asks for details the team needs. It leaves pricing, stock and delivery promises with the person who can verify them.

## How do you test the workflow?

Try fictional enquiries with missing details, an amended quantity and a complaint about an earlier order. Write down the expected action for each. A complaint should reach the support team even if the customer mentions a new purchase.

Review drafts for invented details and count how often staff need to rewrite them. If the same question keeps coming up, consider adding a field to the form.

Explore [AI and business automation services](/services#automation) to plan a workflow around your own inbox.
`,
  },
  {
    slug: "test-website-enquiry-form",
    title: "How to test a website enquiry form before launch",
    excerpt: "Check mobile entry, validation, duplicate submissions and delivery with a practical test plan for your website contact form.",
    category: "qa-automation",
    tags: ["QA", "Enquiries"],
    author: "IYANEXT",
    status: "published",
    publishedAt: "2026-12-13",
    art: "qa",
    body: `
Test an enquiry from both sides. Submit a clearly labelled test message on a phone, then check that the right person can find it in the inbox or dashboard. A confirmation screen alone cannot tell you whether the sales team received the request.

## What counts as a successful submission?

Use a test inbox and a unique reference such as “Launch check 014”. Choose a service, leave optional fields blank and send the form. Find the reference at its destination. Check the selected service, contact details and full message against what you entered.

## Which failures should you try?

| Test | Expected behaviour |
| --- | --- |
| Leave a required field empty | The form identifies the field and keeps the other answers. |
| Type an incomplete email address | The message explains how to fix it. |
| Tap Send twice quickly | The team receives one enquiry. |
| Go offline before sending | The form keeps the message and offers a retry. |
| Use only the keyboard | You can choose a service, give consent and submit in order. |

Run failure tests on a staging copy with outbound notifications going to your test inbox. Check a narrow phone screen with the keyboard open so you can see whether error messages remain readable.

## Which checks should you automate?

Start with a valid submission and a missing required field. For the successful path, check the saved test record as well as the confirmation message. Add a regression test whenever you fix a bug that could lose an enquiry.

See [QA and test automation services](/services#qa) for help building these checks into your release process.
`,
  },
  {
    slug: "what-a-small-business-website-needs",
    title: "What a small business website actually needs on day one",
    excerpt:
      "Fewer pages, clearer calls to action and a contact path that works on a phone. A practical checklist before you spend on extras.",
    category: "website-development",
    tags: ["Small business", "Planning", "Conversion"],
    author: "Seenivasan Iyappan",
    status: "draft",
    publishedAt: null,
    featured: true,
    art: "web",
    body: `
Most small business websites don't fail because they look plain. They fail because a visitor can't work out, in a few seconds, what the business does and how to get in touch. Before you pay for animations, a blog or a booking engine, make sure the basics below are solid.

## 1. One clear sentence at the top

The first screen should say what you do, for whom, and where. "Custom gaming PCs and repairs in Chennai" beats "Welcome to our website" every time. If a visitor has to scroll to understand your business, many won't.

## 2. A contact path that works on a phone

More than half of your visitors will arrive on a mobile phone. Test the site on yours:

- Can you tap the phone number and call?
- Does a WhatsApp button open a chat with a pre-filled message?
- Does the enquiry form work without zooming, and does it say what happens after you send it?

If any of those fail, fix them before anything else.

## 3. Five pages are usually enough

For most service businesses, these cover what customers look for:

| Page | Its one job |
|---|---|
| Home | Explain what you do and point to the next step |
| Services or products | Show what you offer, in the customer's words |
| Work or gallery | Prove you've done it before |
| About | Show there are real people behind the business |
| Contact | Make getting in touch effortless |

Add more pages when you have content that earns its place, not because a template had them.

## 4. Speed is a feature

A slow site loses visitors before they see anything. Compress images, avoid auto-playing videos, and keep plugins to the ones you actually use. Google's free PageSpeed Insights tool will show the biggest problems.

## 5. The search basics

You don't need an SEO campaign on day one, but you do need:

- A unique page title and description for every page
- Your business name, address and phone written the same way everywhere
- A Google Business Profile linked to your website

## 6. Know who can update it

Ask before you build: when your prices or opening hours change, who edits the site, and how? A site that only the developer can change goes out of date quickly.

## What can wait

Blogs, live chat, complex animations and multi-language versions are all useful, but only after the basics above are working. Launch the simple version, watch how people use it, then improve.
`,
  },
  {
    slug: "automating-the-boring-parts",
    title: "Automating the boring parts: where AI helps a small team",
    excerpt:
      "Enquiry sorting, follow-up reminders and weekly reports are good first candidates. How to pick a workflow worth automating.",
    category: "ai-automation",
    tags: ["Automation", "AI", "n8n", "Productivity"],
    author: "Seenivasan Iyappan",
    status: "draft",
    publishedAt: null,
    art: "automation",
    body: `
"Should we use AI?" is the wrong first question. A better one is: **which repetitive task costs us the most time every week?** Start there, and AI becomes one tool among several rather than the goal.

## Signs a task is worth automating

A workflow is a good candidate when it is:

1. **Frequent**: it happens daily or weekly, not twice a year.
2. **Rule-based**: you could write the steps down for a new employee.
3. **Annoying when late**: a missed follow-up loses a customer.
4. **Low-risk if wrong**: a mistake is easy to spot and fix.

If a task ticks all four, it's a strong first project.

## Three good first projects

### Sorting incoming enquiries

Website forms, emails and WhatsApp messages arrive in different places. An automation can collect them in one sheet or CRM, tag each by service and urgency, and notify the right person. A language model can read a free-text message and suggest the category, while a person still confirms anything important.

### Follow-up reminders

Quotes that never get a follow-up are lost revenue. A simple workflow can watch for quotes with no reply after three days and either remind you or send a polite, pre-approved message.

### The weekly report

If someone spends Monday morning copying numbers from three tools into one summary, that's a perfect automation. Pull the data, build the summary, email it at 9 am.

## Tools that fit small teams

- **n8n** or similar workflow tools connect apps without much custom code, and n8n can be self-hosted to keep data in your control.
- **LLM APIs** (such as OpenAI or Claude) handle reading, summarising and classifying text.
- **Local models** through Ollama can work when data must not leave your own machines.

## Keep a human in the loop

Automate the busywork, not the judgement. Anything that sends money, makes promises to customers or deletes data should have a review step. Log what the automation did, so when something looks wrong you can see why.

## Start small, measure, then grow

Pick one workflow. Write down how long it takes today. Automate it, run it for a month, and compare. That number tells you whether the next automation is worth it.
`,
  },
  {
    slug: "selenium-testng-starter-structure",
    title: "A clean starter structure for Selenium and TestNG projects",
    excerpt:
      "Page objects, test data and reporting laid out so the suite stays readable as it grows past the first fifty tests.",
    category: "qa-automation",
    tags: ["Selenium", "TestNG", "Java", "Page Object Model"],
    author: "Seenivasan Iyappan",
    status: "draft",
    publishedAt: null,
    art: "qa",
    body: `
A test suite with ten tests can live in one class. At fifty, without structure, every UI change breaks a dozen files. Here's a layout that stays manageable as it grows.

## The folder layout

\`\`\`text
src/
  main/java/com/example/
    pages/          # Page objects: one class per screen
    components/     # Reusable widgets (header, modal, table)
    core/           # Driver factory, waits, config reader
  test/java/com/example/
    tests/          # Test classes grouped by feature
    data/           # Data providers
  test/resources/
    config/         # env.properties per environment
    testdata/       # JSON or CSV test data
testng.xml
\`\`\`

The rule: **tests describe behaviour, pages know about locators, and core knows about the browser.** Nothing reaches across those lines.

## Page objects return pages

Each method that navigates should return the next page object. Tests then read like the user journey:

\`\`\`java
DashboardPage dashboard = new LoginPage(driver)
    .open()
    .loginAs(user.email(), user.password());

assertTrue(dashboard.isWelcomeVisible());
\`\`\`

Keep assertions in tests, not in page objects. A page object answers questions ("is the banner visible?"); the test decides what the answer should be.

## One place for waits

Scattered \`Thread.sleep()\` calls are the main cause of flaky suites. Put explicit waits in a small helper in \`core/\` and use it everywhere:

\`\`\`java
public WebElement visible(By locator) {
    return new WebDriverWait(driver, Duration.ofSeconds(10))
        .until(ExpectedConditions.visibilityOfElementLocated(locator));
}
\`\`\`

## A thread-safe driver

When you run tests in parallel with TestNG, each thread needs its own browser. A \`ThreadLocal<WebDriver>\` in a driver factory, created in \`@BeforeMethod\` and quit in \`@AfterMethod\`, keeps tests independent.

## Data outside the code

Move test data into \`testdata/\` and feed it through \`@DataProvider\`. Changing a test user shouldn't need a code change, and the same test can cover several inputs.

## Reports someone will read

Add a reporting library (ExtentReports or Allure are common) and capture a screenshot on failure. A failing test should tell you *what* broke and *where* without re-running it.

## Group tests in testng.xml

Use groups such as \`smoke\` and \`regression\`. Run smoke tests on every build and the full regression nightly. Fast feedback keeps developers paying attention to test results.
`,
  },
];
