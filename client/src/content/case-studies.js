// One entry per case study page (/portfolio/<slug>). Facts only, every sentence restates something
// the Portfolio, Products or Home pages already say. Nothing here is invented.
//
// A section is drawn only when its field is filled in: `problem` and `result` are left out of NSK
// until the owner supplies them. A study with no `problem` or no `result` is not "complete", so
// seo.js keeps it out of the sitemap and marks it noindex until both are added (see CASE_STUDIES
// consumers). Missing facts to ask the owner for are listed in `needs` and never shown to visitors.

import { PRODUCTS } from './products.js';

const glee = PRODUCTS.find((p) => p.key === 'glee');

export const CASE_STUDIES = [
  {
    slug: 'gleedesks',
    key: 'glee',
    name: 'GleeDesks School ERP',
    kind: 'School ERP, apps and website',
    title: 'GleeDesks School ERP: Case Study | IYANEXT',
    description: 'How IYANEXT built and runs GleeDesks, the school ERP used by more than 117 private schools in Tamil Nadu, with an app for every role.',
    h1: 'GleeDesks: one school system, with an app for everyone in it',
    lead: 'GleeDesks is the school ERP we build and run ourselves. Admissions, fees, attendance, exams and transport live in one system, and parents, teachers and drivers each get their own app.',
    facts: [
      { label: 'Client', value: 'Our own product', icon: 'building' },
      { label: 'What we did', value: 'Built and run by IYANEXT: the system, the apps and the website', icon: 'code' },
      { label: 'Built for', value: 'Private schools', icon: 'users' },
      { label: 'Apps', value: 'Administrators, teachers, parents and drivers', icon: 'devices' },
    ],
    problem: 'Schools kept fees in one register and attendance in another, while parents asked for updates on WhatsApp. They wanted one place for all of it.',
    built: [
      'One platform with its own app for each person in the school.',
      'Parents see attendance, fees, results and leave, and can ask an AI assistant that answers from their child\u2019s school records.',
      'Teachers mark attendance, approve leave and enter marks.',
      'Drivers start each trip from the Driver App, which turns on live bus tracking.',
    ],
    website: 'We also built the gleedesks.com website, which leads with a free demo booking and shows the Parent, Teacher and Driver apps, and the marketing that sends schools to it.',
    // Only a usage fact, not a measured before-and-after result. Owner to confirm the figure and its date.
    result: {
      heading: 'Where it stands today',
      text: 'More than 117 private schools across Tamil Nadu use GleeDesks for attendance, fees, exams, transport and AI-based learning.',
    },
    link: { href: 'https://www.gleedesks.com', label: 'www.gleedesks.com' },
    shots: [
      ...glee.shots,
      { src: '/images/gleedesks/gleedesks-website.jpg', width: 1600, height: 824, alt: 'The gleedesks.com home page: One platform to run your entire school, with a phone showing attendance, fees and live bus tracking', caption: 'The gleedesks.com website', wide: true },
    ],
    needs: ['Confirm the 117 figure and the date it is true', 'A measured result for a school (time saved, fees collected, anything the owner can stand behind)', 'What made the build hard'],
  },
  {
    slug: 'nsk-computer-zone',
    key: 'nsk',
    name: 'NSK Computer Zone',
    kind: 'Website and social media',
    title: 'NSK Computer Zone Website Case Study | IYANEXT',
    description: 'The website and social content IYANEXT made for NSK Computer Zone, a computer shop, wholesale dealer and PC builder in Thillai Nagar, Trichy.',
    h1: 'NSK Computer Zone: a computer shop\u2019s catalogue, online',
    lead: 'NSK Computer Zone is a computer shop, wholesale dealer and PC builder in Thillai Nagar, Trichy. It sells, builds, repairs and upgrades computers, and its site lists more than 100 products.',
    facts: [
      { label: 'Client', value: 'NSK Computer Zone, Trichy', icon: 'building' },
      { label: 'What we did', value: 'Website and social content', icon: 'code' },
    ],
    problem: '',
    built: [
      'A website where customers browse laptops, gaming PCs, professional PCs, components and accessories.',
      'Each product has photos and key specs, with buttons to enquire or message the shop on WhatsApp.',
      'A Build Your PC button starts a custom build.',
    ],
    website: '',
    result: null,
    link: { href: 'https://www.nskcomputerzone.com', label: 'www.nskcomputerzone.com' },
    shots: [
      { src: '/images/nsk/nsk-home.jpg', width: 1600, height: 887, alt: 'The NSK Computer Zone home page: Power your next level, with a gaming PC and live system readings', caption: 'Home page', wide: true },
      { src: '/images/nsk/nsk-laptop-card.jpg', width: 720, height: 900, alt: 'A laptop listing on the NSK Computer Zone site, showing the ASUS ROG Strix G16 with its key specs', caption: 'A laptop listing with key specs' },
      { src: '/images/nsk/nsk-shelf.jpg', width: 1600, height: 940, alt: 'The On the shelf now section of the NSK Computer Zone site, with cabinets and 4K monitors and a WhatsApp button on each', caption: 'On the shelf now, with a WhatsApp button on each item' },
    ],
    needs: ['What the shop asked for, in their words (the problem)', 'A measurable result, and whether NSK may be named', 'Which social platforms and how often'],
  },
];

// A case study is only listed in search and the sitemap once it has a problem and a result.
export const isComplete = (c) => Boolean(c.problem && c.result);
export const casePath = (c) => `/portfolio/${c.slug}`;
export const CASE_BY_PATH = Object.fromEntries(CASE_STUDIES.map((c) => [casePath(c), c]));
export const CASE_BY_KEY = Object.fromEntries(CASE_STUDIES.map((c) => [c.key, c]));
