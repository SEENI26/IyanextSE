// Articles for /insights. Each one is plain data plus a small Markdown body (## and ### headings,
// "- " and "1. " lists, | tables |, **bold** and [links](/path)).
//
// status: 'draft' articles are never prerendered, never listed in the sitemap or llms.txt, and
// only open on the dev server (npm run dev:client) at /insights/<slug>. To publish one, set
// status: 'published' and a `published` date (YYYY-MM-DD), then rebuild.
//
// Facts rule: product statements repeat what the product pages say (content/products.js). Every
// GST statement is checked against an official government source listed in `sources`.

const EINVOICE_PAMPHLET = {
  label: 'Steps for e-Invoicing (GSTN, updated 17 August 2023), tutorial.gst.gov.in',
  url: 'https://tutorial.gst.gov.in/downloads/news/pamphlet_e_invoice_overview_updated_on_17_08_2023_approved_final.pdf',
};

export const ARTICLES = [
  {
    slug: 'how-to-choose-a-school-erp',
    status: 'draft',
    published: null,
    updated: null,
    title: 'How to Choose a School ERP: Checklist for Tamil Nadu Schools',
    description: 'A practical checklist for private schools in Tamil Nadu comparing school ERP software: fees, attendance, report cards, parent apps, transport, data and support.',
    h1: 'How to choose a school ERP: a checklist for private schools in Tamil Nadu',
    summary: 'What to check before you choose school ERP software, from fees and attendance to parent apps, transport, your data and support.',
    product: 'school-erp',
    sources: [],
    review: [
      'Product facts about GleeDesks are taken from the GleeDesks product page.',
      'There are no statistics, prices or claims about other vendors in this article.',
      'Check that the closing section still matches what GleeDesks offers before publishing.',
    ],
    body: `A school ERP holds the records your school runs on: admissions, fees, attendance, marks and the messages that go to parents. Changing systems takes effort, so it pays to compare carefully before you sign up. Use this checklist to prepare for demos and to compare the options side by side.

## 1. Write down what goes wrong today

Before you look at any software, list the problems you want to fix. For many schools the list looks something like this:

- Fees recorded in one register and attendance in another
- Parents asking for updates on WhatsApp, one message at a time
- Report cards put together by hand at the end of each term
- No easy way to see where the school bus is

Keep this list in front of you during every demo. A good school ERP should solve the problems on it, not just show features you will never use.

## 2. Check that everyone gets a tool made for them

A school ERP is used by very different people. Ask who each part of the system is for:

- **The office:** admissions, student records and fee collection
- **Teachers:** attendance, marks and leave, ideally from a phone
- **Parents:** attendance, fees, results and school updates in one place
- **Drivers:** if you run buses, a simple way to start each trip

If teachers or parents find the system hard to use, they will go back to registers and WhatsApp. Ask to see each person's screen, not just the admin dashboard.

## 3. Look closely at fees

Fees are where mistakes cost the most. Ask:

- Can the office see which fees are paid and which are due, for each student?
- Can parents see their child's fee status themselves?
- Are fees kept in the same system as the student record, or in a separate tool?

## 4. Attendance, marks and report cards

- Can teachers mark attendance quickly, from the classroom?
- Who enters marks, and how do they reach the report card?
- If your school follows the State Board, CBSE or another board, ask to see a report card in the format your school uses.

## 5. Parent communication

Parents judge the school partly by how well it keeps them informed. Ask:

- What can parents see in their app: attendance, fees, results, leave?
- Can parents ask questions and get answers without calling the office?
- Which languages does the parent app support, and does that suit the parents at your school?

## 6. Transport

If your school runs buses, ask whether the system includes the driver's side of the trip, and whether bus tracking starts automatically when a trip begins or depends on someone remembering to switch it on.

## 7. Your data

- Who owns the data you put into the system?
- Can you export your records if you ever need to?
- How will your existing records move from registers and spreadsheets into the new system, and who does that work?

## 8. Training and support

- Who trains the office staff and the teachers?
- Who do you call when something goes wrong in the middle of the term?
- How are updates delivered, and do they interrupt the school day?

## 9. Ask for a demo built around your school

A general demo shows the best parts of a product. Ask instead to walk through your own week: a new admission, a fee payment, a day's attendance, an exam and a parent's question. If you can, speak to another school that already uses the system.

## 10. Understand the price before you decide

Ask what is included and what costs extra: the parent and teacher apps, transport, training, support and future updates. Get the scope and the price in writing.

## Where GleeDesks fits

GleeDesks is the school ERP that IYANEXT builds and runs. It keeps admissions, student records, fees, attendance, report cards and parent updates in one system, with its own app for administrators, teachers, parents and drivers. Parents can ask an AI assistant that answers from their child's school records, and live bus tracking turns on when the driver starts a trip. More than 117 private schools across Tamil Nadu use it.

Use this checklist when you look at GleeDesks too. [See the GleeDesks School ERP page](/products/school-erp) or book a free demo at [www.gleedesks.com](https://www.gleedesks.com).`,
  },
  {
    slug: 'offline-vs-online-billing-software',
    status: 'draft',
    published: null,
    updated: null,
    title: 'Offline vs Online Billing Software for Small Shops | IYANEXT',
    description: 'Offline or online billing software for a small shop? How each works, what to ask before choosing, and what GST e-invoicing means for your choice.',
    h1: 'Offline vs online billing software for small shops',
    summary: 'How offline and online billing software differ, how to choose for your counter, and what GST e-invoicing means for the choice.',
    product: 'offline-billing-software',
    sources: [EINVOICE_PAMPHLET],
    review: [
      'GST: every e-invoicing statement is taken from the GSTN pamphlet listed under Sources (threshold, coverage, IRN, reporting methods). Recheck the threshold before publishing, as it can change by notification.',
      'The article does not say whether IYANEXT\u2019s billing software prepares e-invoices, because that is not confirmed. Add it only if it is.',
      'General statements about offline and cloud software are framed as questions to ask a vendor, not as facts about any product.',
    ],
    body: `If you run a small shop, the first decision about billing software is where it runs: on a computer at your counter (offline), or in the cloud, opened over the internet (online). Both can do the job. The right choice depends on how your shop works.

## The short answer

- Choose **offline billing software** if billing must keep going when your internet connection drops.
- Choose **online billing software** if you would rather open your billing online than keep it on one computer.

## What each one means

**Offline billing software** is installed on a computer at your counter. It does not need an internet connection to make a bill.

**Online billing software** runs in the cloud. You open it online, so it needs an internet connection while you bill.

| Question | Offline | Online |
| Where does it run? | On a computer at your counter | In the cloud |
| Does billing need the internet? | No | Yes |
| Where are your records kept? | Ask the vendor: usually on the counter computer | Ask the vendor: usually with the cloud service |
| Who looks after backups? | Ask the vendor | Ask the vendor |

## Questions to ask before you choose

1. **How reliable is the internet at your counter?** If the connection drops during a busy hour, an online system may stop billing until it returns. An offline system keeps going.
2. **How many counters or branches do you have?** Ask each vendor how billing works across more than one counter or shop.
3. **Who looks after backups?** With software on your own computer, ask how backups are made and where they are kept. With cloud software, ask the same of the vendor.
4. **What do you need at the counter?** Make a list, for example GST-ready invoices, barcode scanning and stock tracking, and check each item in a demo.
5. **What happens when you grow?** Ask whether you can move between versions later without losing your records.

## What GST e-invoicing means for your choice

Most small shops bill customers directly, but if you also sell to other GST-registered businesses, e-invoicing may apply to you as your turnover grows. These points come from the GST Network's own guide to e-invoicing:

- E-invoicing does not mean the government makes your invoices. You keep making invoices in your own billing software, then report them to an Invoice Registration Portal (IRP).
- It applies to taxpayers whose aggregate turnover, counted by PAN, exceeds the notified limit in any preceding financial year since 2017-18. Since 1 August 2023 that limit has been ₹5 crore.
- It covers invoices, credit notes and debit notes for business-to-business (B2B) supplies, supplies to SEZs, exports and deemed exports.
- When you report an invoice, the IRP returns it with a unique Invoice Reference Number (IRN) and a QR code. A GST invoice for a B2B transaction is valid only with a valid IRN.
- Most IRPs accept reports through an offline tool, an online web tool, a mobile app or an API.

So offline billing software can still be used by a business that e-invoices, but each B2B invoice must still be reported to an IRP to get its IRN. If e-invoicing applies to you, or soon will, ask any vendor how their software helps with that step.

These points are a summary for guidance, not tax advice. Check the current rules on the official GST portals, or with your tax adviser.

## IYANEXT's two versions

IYANEXT's billing software for shops that bill at the counter comes in both forms:

- The [Offline Billing Software](/products/offline-billing-software) is installed on a Windows desktop and keeps working without an internet connection, with GST-ready invoices, barcode scanning at the counter and stock tracking.
- The [Online Billing Software](/products/online-billing-software) runs in the cloud, and you open it online.

Not sure which suits your shop? Tell us how you bill today and we will help you decide.`,
  },
];

export const articlePath = (a) => `/insights/${a.slug}`;
export const PUBLISHED_ARTICLES = ARTICLES.filter((a) => a.status === 'published' && a.published);
export const ARTICLE_BY_PATH = Object.fromEntries(ARTICLES.map((a) => [articlePath(a), a]));
