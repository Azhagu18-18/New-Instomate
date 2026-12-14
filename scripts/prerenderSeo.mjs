import fs from 'fs';
import path from 'path';

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(templatePath, 'utf-8');

const ROUTES = [
  {
    path: 'laptops',
    title: 'Inspected Business & Student Laptops | INSOMATE',
    description:
      'Browse internationally sourced, multi-stage inspected HP EliteBook, Dell Latitude, and Dell OptiPlex desktop systems with transparent grading and warranty.'
  },
  {
    path: 'categories',
    title: 'Hardware Categories — HP, Dell, Lenovo, Acer, ASUS & Desktops | INSOMATE',
    description:
      'Explore all six INSOMATE computer and enterprise laptop divisions.'
  },
  {
    path: 'academy',
    title: 'INSOMATE Digital Academy — SEO & Digital Marketing Training for College Students',
    description:
      'Hands-on SEO and Digital Marketing training for college students covering Search Console, GA4, Google Ads, Meta Ads, and live audits.'
  },
  {
    path: 'academy/seo-training',
    title: 'Search Engine Optimization (SEO) Career Mastery | INSOMATE Digital Academy',
    description:
      'Learn Keyword Research, On-Page, Technical SEO, Local SEO, Search Console, Google Analytics, and SEO Auditing with live projects.'
  },
  {
    path: 'academy/digital-marketing',
    title: 'Digital Marketing & Performance Campaigns | INSOMATE Digital Academy',
    description:
      'Master Social Media Marketing, Google Ads, Meta Ads, Content Marketing, Email Marketing, and Campaign Analytics for college careers.'
  },
  {
    path: 'about',
    title: 'About INSOMATE — International Sourcing & Quality Assurance',
    description:
      'Learn how INSOMATE procures, tests, and grades corporate-fleet laptops and trains college students through our Digital Academy.'
  },
  {
    path: 'contact',
    title: 'Contact INSOMATE — Coimbatore Sales, Support & Academy Desk',
    description:
      'Reach INSOMATE in Coimbatore for enterprise laptop orders, bulk desktop quotes, warranty support, or Digital Academy student enquiries.'
  }
];

for (const route of ROUTES) {
  const outDir = path.join(distDir, route.path);
  fs.mkdirSync(outDir, { recursive: true });
  const html = baseHtml
    .replace(/<title>.*?<\/title>/, `<title>${route.title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/s,
      `<meta name="description" content="${route.description}" />`
    );
  fs.writeFileSync(path.join(outDir, 'index.html'), html);
}

console.log(`Prerendered SEO HTML snapshots for ${ROUTES.length} routes.`);
