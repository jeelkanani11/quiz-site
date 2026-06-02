const { SitemapStream, streamToPromise } = require('sitemap');
const { writeFileSync } = require('fs');

const sitemap = new SitemapStream({
  hostname: 'https://shareitforpcappdownload.com/',
});

const categoriesData = [
  { name: "General Knowledge" },
  { name: "Cricket" },
  { name: "Bollywood" },
  { name: "History" },
  { name: "Business" },
  { name: "Technology" },
  { name: "Music" },
  { name: "Science" },
  { name: "Books" },
  { name: "Travel" },
  { name: "Art" },
  { name: "Geography" },
  { name: "Food" },
];

// Static Routes
const routes = [
  '/',
  '/about',
  '/category',
  '/contact',
  '/start',
  '/privacy',
  '/terms',
  '/rule',
];

// Dynamic Routes
categoriesData.forEach((cat) => {
  const slug = cat.name
    .toLowerCase()
    .replace(/\s+/g, '-');

  routes.push(`/category/${slug}`);
  routes.push(`/quiz/${slug}`);
});

// Add routes
routes.forEach((route) => {
  sitemap.write({
    url: route,
    changefreq: 'daily',
    priority: 0.8,
  });
});

sitemap.end();

// Pretty XML Format
streamToPromise(sitemap).then((data) => {
  const formatted = data
    .toString()
    .replace(/></g, '>\n<');

  writeFileSync('./public/sitemap.xml', formatted);

  console.log('✅ Sitemap generated successfully!');
});