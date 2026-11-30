import fs from 'fs';
const u=(process.env.VITE_SITE_URL||'').replace(/\/$/,'');
const p=['','/about','/products-services','/our-work','/contact'];
fs.writeFileSync('public/robots.txt',`User-agent: *\nAllow: /\n${u?`Sitemap: ${u}/sitemap.xml\n`:''}`);
fs.writeFileSync('public/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${p.map(x=>`<url><loc>${u}${x||'/'}</loc></url>`).join('\n')}\n</urlset>\n`);
