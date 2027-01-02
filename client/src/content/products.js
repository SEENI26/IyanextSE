// One entry per product page (/products/<slug>). The pages, their head tags, structured data,
// the sitemap and llms.txt are all built from this file, so the page and its schema always match.
//
// Facts only. Every sentence restates something the site already says (Products, Solutions and
// Portfolio pages, the Services FAQ, the Contact page) or a rule from the Nex chat prompt
// (no published prices; fit and pricing confirmed with the team). Anything not confirmed is left
// out rather than guessed: no prices, ratings, client names or platforms we have not been told.
// Screenshots are listed only where real ones exist (GleeDesks).

const PRICE_FAQ = (name) => ({
  q: `How much does ${name} cost?`,
  a: `We do not publish fixed prices, because the cost depends on what you need. Details, pricing and fit are confirmed with our team. Send an enquiry on this page or message us on WhatsApp, and we will reply by email with the next steps.`,
});

export const PRODUCTS = [
  {
    slug: 'school-erp',
    key: 'glee',
    name: 'GleeDesks School ERP',
    short: 'GleeDesks',
    category: 'School ERP',
    service: 'GleeDesks School ERP',
    title: 'GleeDesks School ERP Software for Private Schools | IYANEXT',
    description: 'GleeDesks is school ERP software for private schools. Admissions, student records, fees, attendance, report cards and parent updates, with an app for every role.',
    h1: 'School ERP software for private schools',
    intro: 'GleeDesks keeps admissions, student records, fees, attendance, report cards and parent updates in one system, with a dedicated app for administrators, teachers, parents and drivers. More than 117 private schools across Tamil Nadu already run on it.',
    facts: [
      { label: 'Built for', value: 'Private schools', icon: 'users' },
      { label: 'Apps', value: 'Administrators, teachers, parents and drivers', icon: 'devices' },
      { label: 'Used by', value: 'More than 117 private schools in Tamil Nadu', icon: 'building' },
    ],
    who: 'Private schools. The office, the teachers, the parents and the school\u2019s drivers each get an app of their own, so everyone works from the same records.',
    problem: 'Fees kept in one register, attendance in another, and parents asking for updates on WhatsApp. GleeDesks puts all of it in one place.',
    features: [
      { icon: 'userPlus', title: 'Admissions and student records', text: 'Admissions and every student\u2019s record kept in one system.' },
      { icon: 'wallet', title: 'Fee collection', text: 'Fees recorded in the same place as the rest of the student record, and visible to parents in their app.' },
      { icon: 'calendarCheck', title: 'Daily attendance', text: 'Teachers mark attendance from the Teacher App, and parents see it in the Parent App.' },
      { icon: 'fileText', title: 'Marks and report cards', text: 'Teachers enter marks, and parents see results in the Parent App.' },
      { icon: 'bell', title: 'Parent updates and leave', text: 'Parents see attendance, fees, results and leave. Teachers approve leave from their app.' },
      { icon: 'eye', title: 'AI assistant for parents', text: 'In the Parent App, parents can ask an AI assistant that answers from their child\u2019s school records.' },
      { icon: 'globe', title: 'Live bus tracking', text: 'Drivers start each trip from the Driver App, which turns on live bus tracking.' },
    ],
    shots: [
      { src: '/images/gleedesks/gleedesks-dashboard.jpg', width: 1200, height: 750, alt: 'The GleeDesks admin dashboard, with totals for students, teachers, vehicles, attendance and fee arrears, and live bus tracking on a map', caption: 'The admin dashboard, with live bus tracking.', wide: true },
      { src: '/images/gleedesks/app-parent.jpg', width: 560, height: 1224, alt: 'The GleeDesks Parent App on a phone', caption: 'Parent App' },
      { src: '/images/gleedesks/app-teacher.jpg', width: 560, height: 1224, alt: 'The GleeDesks Teacher App on a phone', caption: 'Teacher App' },
      { src: '/images/gleedesks/app-driver.jpg', width: 560, height: 1224, alt: 'The GleeDesks Driver App on a phone', caption: 'Driver App' },
    ],
    site: { href: 'https://www.gleedesks.com', label: 'www.gleedesks.com', text: 'GleeDesks has its own website, where schools can see the apps and book a free demo.' },
    solution: { industry: 'edu', label: 'Software for schools' },
    portfolio: { key: 'glee', label: 'GleeDesks School ERP case study' },
    schema: { applicationCategory: 'EducationalApplication', sameAs: ['https://www.gleedesks.com'] },
    faqs: [
      { q: 'What is GleeDesks School ERP?', a: 'GleeDesks is the school ERP that IYANEXT builds and runs. It keeps admissions, student records, fees, attendance, report cards and parent updates in one system, with separate apps for administrators, teachers, parents and drivers.' },
      { q: 'Which schools use GleeDesks?', a: 'GleeDesks is built for private schools. More than 117 private schools across Tamil Nadu use it for attendance, fees, exams and transport.' },
      { q: 'Which apps come with GleeDesks?', a: 'There is an app for each person in the school. Parents see attendance, fees, results and leave. Teachers mark attendance, approve leave and enter marks. Drivers start each trip from the Driver App.' },
      { q: 'Does GleeDesks include live bus tracking?', a: 'Yes. Live bus tracking turns on when the driver starts the trip from the Driver App.' },
      { q: 'Does GleeDesks use AI?', a: 'Yes. The Parent App includes an AI assistant that answers parents\u2019 questions from their child\u2019s school records.' },
      PRICE_FAQ('GleeDesks'),
    ],
  },
  {
    slug: 'offline-billing-software',
    key: 'off',
    name: 'Offline Billing Software',
    short: 'Offline Billing',
    category: 'Billing software',
    service: 'Offline Billing Software',
    title: 'Offline Billing Software for Windows, GST-Ready | IYANEXT',
    description: 'Offline billing software for Windows: GST-ready invoices, barcode scanning at the counter and stock tracking, and it keeps working even when the internet drops.',
    h1: 'Offline billing software for Windows',
    intro: 'Billing software that lives on your Windows desktop. It makes GST-ready invoices, scans barcodes at the counter and keeps track of your stock, and it carries on working when the internet connection drops.',
    facts: [
      { label: 'Built for', value: 'Shops that bill at the counter', icon: 'users' },
      { label: 'Platform', value: 'Windows desktop', icon: 'devices' },
      { label: 'Works', value: 'Offline, without an internet connection', icon: 'wifiOff' },
    ],
    who: 'Shops that bill at the counter and need billing to carry on even when the internet connection does not.',
    problem: 'Bills written by hand and stock counted from memory. Once every sale goes through the counter, each sale and every stock count sits in one place.',
    features: [
      { icon: 'receipt', title: 'GST-ready invoices', text: 'Invoices made at the counter, ready for GST.' },
      { icon: 'barcode', title: 'Barcode scanning', text: 'Scan barcodes right at the counter.' },
      { icon: 'box', title: 'Stock tracking', text: 'Keep track of your stock instead of counting it from memory.' },
      { icon: 'wifiOff', title: 'Works without internet', text: 'Installed on a Windows desktop, so billing keeps working when the connection drops.' },
    ],
    shots: [
      { src: '/images/billing/billing-screen.jpg', width: 1600, height: 914, alt: 'The Offline Billing Software billing screen, with items, weights, Cash and UPI payment and change', caption: 'Fast billing: Tamil or English search, weight and quantity, Cash or UPI, and the change worked out for you.', wide: true },
      { src: '/images/billing/billing-tamil-search.jpg', width: 1600, height: 914, alt: 'Searching products in Tamil or English on the billing screen, with matching products listed with price and stock', caption: 'Type in Tamil or English and matching products appear.' },
      { src: '/images/billing/billing-dashboard.jpg', width: 1600, height: 914, alt: 'The Offline Billing Software dashboard, with today\u2019s sales, cash, UPI and credit, recent invoices and low stock', caption: 'Dashboard: today\u2019s sales, cash, UPI, credit, profit and low stock at a glance.' },
      { src: '/images/billing/billing-stock.jpg', width: 1600, height: 914, alt: 'The Stock Management screen, listing each product with its stock, minimum stock and stock value, with low stock marked', caption: 'Stock Management: current stock, low stock alerts and Excel upload.' },
      { src: '/images/billing/billing-daily-sales.jpg', width: 1600, height: 914, alt: 'The Daily Sales Report, listing each invoice with payment method, total, amount received and credit due', caption: 'Daily Sales Report: print it, or export it to PDF or Excel.' },
    ],
    solution: { industry: 'retail', label: 'Software for retail shops' },
    portfolio: { key: 'bill', label: 'Retail Billing Software case study' },
    schema: { applicationCategory: 'BusinessApplication', operatingSystem: 'Windows' },
    faqs: [
      { q: 'Does the Offline Billing Software need an internet connection?', a: 'No. It is installed on a Windows desktop and keeps working even when the internet drops.' },
      { q: 'Which computer does it run on?', a: 'A Windows desktop computer at your counter.' },
      { q: 'Can it make GST invoices?', a: 'Yes. It makes GST-ready invoices at the counter.' },
      { q: 'Can I scan barcodes and track stock?', a: 'Yes. It has barcode scanning at the counter and stock tracking.' },
      { q: 'Is there an online version?', a: 'Yes. If you would rather open it online, our Online Billing Software runs in the cloud.', link: { to: '/products/online-billing-software', label: 'See the Online Billing Software' } },
      PRICE_FAQ('the Offline Billing Software'),
    ],
  },
  {
    slug: 'online-billing-software',
    key: 'on',
    name: 'Online Billing Software',
    short: 'Online Billing',
    category: 'Billing software',
    service: 'Online Billing Software',
    title: 'Online Billing Software That Runs in the Cloud | IYANEXT',
    description: 'Online billing software for shops that bill at the counter. It runs in the cloud and you simply open it online. There is also a Windows version that works offline.',
    h1: 'Online billing software in the cloud',
    intro: 'Our billing software for shops comes in two versions. This one runs in the cloud and you open it online. The other is installed on a Windows desktop and works offline.',
    facts: [
      { label: 'Built for', value: 'Shops that bill at the counter', icon: 'users' },
      { label: 'Platform', value: 'Cloud', icon: 'cloud' },
      { label: 'Works', value: 'Online', icon: 'wifi' },
    ],
    who: 'Shops that bill at the counter and would rather open their billing software online.',
    problem: 'Bills written by hand and stock counted from memory. Moving billing into software puts every sale in one place, and with the cloud version you simply open it online.',
    features: [
      { icon: 'cloud', title: 'Runs in the cloud', text: 'The software runs in the cloud.' },
      { icon: 'globe', title: 'Opens online', text: 'You simply open it online.' },
    ],
    shots: [],
    solution: { industry: 'retail', label: 'Software for retail shops' },
    portfolio: { key: 'bill', label: 'Retail Billing Software case study' },
    schema: { applicationCategory: 'BusinessApplication' },
    faqs: [
      { q: 'What is the Online Billing Software?', a: 'It is the cloud version of IYANEXT\u2019s billing software for shops that bill at the counter. It runs in the cloud and you open it online.' },
      { q: 'How is it different from the Offline Billing Software?', a: 'The Offline Billing Software is installed on a Windows desktop and keeps working without an internet connection. The Online Billing Software runs in the cloud, so you open it online.', link: { to: '/products/offline-billing-software', label: 'See the Offline Billing Software' } },
      { q: 'Which version should my shop choose?', a: 'If your counter has to keep billing when the internet connection drops, choose the offline version. If you would rather open your billing online, choose the cloud version. Tell us how your shop works and we will happily help you decide.' },
      { q: 'Can I see a demo?', a: 'Of course. Send an enquiry on this page with the Online Billing Software selected, or message us on WhatsApp, and we will set one up.' },
      PRICE_FAQ('the Online Billing Software'),
    ],
  },
  {
    slug: 'restaurant-ordering-system',
    key: 'rest',
    name: 'Restaurant Ordering System',
    short: 'Restaurant Ordering',
    category: 'Ordering system',
    service: 'Restaurant Ordering System',
    title: 'Restaurant Ordering System for Table & Online Orders | IYANEXT',
    description: 'A restaurant ordering system that takes table and online orders on one screen and sends each one straight to the kitchen board. Ask us for a demo.',
    h1: 'Restaurant ordering system for table and online orders',
    intro: 'Takes table orders and online orders on one screen and sends each one straight to the kitchen board.',
    facts: [
      { label: 'Built for', value: 'Restaurants', icon: 'users' },
      { label: 'Category', value: 'Ordering system', icon: 'layers' },
    ],
    who: 'Restaurants that take orders at the table and online, and would rather see both in one place.',
    problem: 'Orders called across the floor, and online orders arriving on a separate tablet. Here, table and online orders arrive on one screen.',
    features: [
      { icon: 'utensils', title: 'Table orders', text: 'Orders taken at the table go onto the same screen.' },
      { icon: 'globe', title: 'Online orders on the same screen', text: 'Online orders arrive next to table orders, not on a separate tablet.' },
      { icon: 'bell', title: 'Straight to the kitchen board', text: 'Each order is sent straight to the kitchen board.' },
    ],
    shots: [],
    solution: { industry: 'food', label: 'Software for restaurants' },
    portfolio: null,
    schema: { applicationCategory: 'BusinessApplication' },
    faqs: [
      { q: 'What does the Restaurant Ordering System do?', a: 'It takes table orders and online orders on one screen and sends each one straight to the kitchen board.' },
      { q: 'Can it handle online orders as well as table orders?', a: 'Yes. Online orders arrive on the same screen as table orders, instead of on a separate tablet.' },
      { q: 'How does the kitchen get each order?', a: 'Each order is sent straight to the kitchen board, so it does not have to be called across the floor.' },
      { q: 'Can I see a demo?', a: 'Of course. Send an enquiry on this page with the Restaurant Ordering System selected, or message us on WhatsApp, and we will set one up.' },
      PRICE_FAQ('the Restaurant Ordering System'),
    ],
  },
  {
    slug: 'hotel-management-system',
    key: 'hotel',
    name: 'Hotel Management System',
    short: 'Hotel Management',
    category: 'Hotel management software',
    service: 'Hotel Management System',
    title: 'Hotel Management Software: Reservations & Billing | IYANEXT',
    description: 'Hotel management software in one online platform: room reservations, guest check-ins, billing and housekeeping, covering the whole daily running of your hotel.',
    h1: 'Hotel management software for reservations, check-ins and billing',
    intro: 'One online platform for room reservations, guest check-ins, billing and housekeeping, covering the daily running of the hotel.',
    facts: [
      { label: 'Built for', value: 'Hotels', icon: 'users' },
      { label: 'Platform', value: 'Web application', icon: 'devices' },
      { label: 'Deployment', value: 'Online', icon: 'cloud' },
    ],
    who: 'Hotels that would rather keep reservations, check-ins, billing and housekeeping in one place.',
    problem: 'Bookings, guest check-ins, bills and housekeeping each tracked in a different place. Here they share one online platform.',
    features: [
      { icon: 'calendarCheck', title: 'Room reservations', text: 'Take and keep room reservations in one place.' },
      { icon: 'userPlus', title: 'Guest check-ins', text: 'Check guests in on the same platform as their booking.' },
      { icon: 'receipt', title: 'Billing', text: 'Bill guests from the same system.' },
      { icon: 'bed', title: 'Housekeeping', text: 'Housekeeping is managed alongside reservations and check-ins.' },
    ],
    shots: [],
    // The interactive 3D hotel tour (components/products/hotel), shown on the product page too.
    tour: 'hotel',
    // How a hotel management system works, for search engines, answer engines and AI assistants.
    // General statements describe hotel software as a category; statements about IYANEXT's
    // system repeat only the confirmed facts above. No statistics, prices or tax claims.
    guide: {
      eyebrow: 'How it works',
      title: 'How a hotel management system runs a modern hotel',
      answer: 'A hotel management system is software that keeps a hotel\u2019s rooms, reservations, guests and bills in one place. The front desk takes a booking, checks the guest in and bills them at check-out from the same record, and housekeeping works from the same room list.',
      stepsTitle: 'One guest\u2019s stay, step by step',
      steps: [
        { icon: 'calendarCheck', title: 'The booking', text: 'A reservation is saved against a room and a set of dates. The room now shows as reserved for those nights, so nobody at the desk offers it to another guest.' },
        { icon: 'key', title: 'Arrival and check-in', text: 'When the guest arrives, the front desk opens their booking instead of writing a new entry, checks their details and hands over the key. The room changes from reserved to occupied.' },
        { icon: 'bed', title: 'The stay', text: 'Housekeeping sees which rooms are occupied, which guests have left and which rooms are ready again. A room under repair can be marked so it is not booked by mistake.' },
        { icon: 'receipt', title: 'Billing and check-out', text: 'Each night\u2019s room charge is added to the guest\u2019s bill during the stay. At check-out the bill is already there to settle, so nobody totals it by hand at the counter.' },
        { icon: 'moon', title: 'Close of day', text: 'The owner can look back at the day\u2019s check-ins and check-outs, see which rooms are free tonight and check what was billed, without going through the register page by page.' },
      ],
      qa: [
        { icon: 'building', q: 'What is a hotel management system?', a: 'It is software that runs the daily work of a hotel from one place: room reservations, guest check-ins and check-outs, billing and housekeeping. Many hotels call it a property management system, or PMS. The two names are generally used for the same kind of software.' },
        { icon: 'users', q: 'Why do hotels move from a register to software?', a: 'A register works while one person takes every booking. Once two people share the front desk, or rooms turn over every day, it gets easy to promise a room twice, lose track of a bill or send housekeeping to a room that is still occupied. With one shared system, everyone works from the same room list.' },
        { icon: 'globe', q: 'Is hotel management software installed or online?', a: 'Both kinds exist. Installed software runs on one computer at the desk. Online software runs in a web browser, so it is not tied to one machine. IYANEXT\u2019s Hotel Management System is a web application that runs online.' },
        { icon: 'eye', q: 'What should a small hotel or lodge look for?', a: 'Start with an ordinary day. Can the front desk see which rooms are free tonight, check a guest in from their booking and produce the bill at check-out? Can housekeeping see which rooms need cleaning? Ask for a demo using your own rooms before you decide.' },
      ],
      fit: 'IYANEXT\u2019s Hotel Management System is one online platform for room reservations, guest check-ins, billing and housekeeping, covering the daily running of the hotel. If you would like to see it with your own rooms, ask us for a demo.',
    },
    solution: { industry: 'stay', label: 'Software for hotels' },
    portfolio: null,
    schema: { applicationCategory: 'BusinessApplication', operatingSystem: 'Web browser' },
    faqs: [
      { q: 'What does the Hotel Management System do?', a: 'It manages hotel operations in one platform, from room reservations and guest check-ins to billing, housekeeping and daily business management.' },
      { q: 'Is it an online system?', a: 'Yes. It is a web application that runs online.' },
      { q: 'Does it include billing?', a: 'Yes. Billing is part of the same platform as reservations and check-ins.' },
      { q: 'Does it cover housekeeping?', a: 'Yes. Housekeeping is managed in the same platform.' },
      PRICE_FAQ('the Hotel Management System'),
    ],
  },
];

export const productPath = (p) => `/products/${p.slug}`;
export const PRODUCT_BY_PATH = Object.fromEntries(PRODUCTS.map((p) => [productPath(p), p]));
export const PRODUCT_BY_KEY = Object.fromEntries(PRODUCTS.map((p) => [p.key, p]));

// The product a URL belongs to, for tracking clicks by product ("none" elsewhere).
export const productSlugForPath = (pathname) => (PRODUCT_BY_PATH[pathname] ? PRODUCT_BY_PATH[pathname].slug : 'none');
