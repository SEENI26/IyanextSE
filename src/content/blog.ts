/**
 * Blog posts.
 *
 * Bodies are Markdown (GitHub-flavoured) so the same format can move into the
 * database in Phase 5 and be edited from the admin dashboard in Phase 6.
 * Raw HTML in Markdown is NOT rendered (react-markdown default), which keeps
 * admin-authored content safe from script injection.
 *
 * STATUS: all three posts are drafts written for review. Drafts render in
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
