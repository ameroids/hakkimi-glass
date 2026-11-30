import { BIZ } from './data.js';
import logoAsset from './assets/logo.png';

export const waLink = (m) => `https://wa.me/${BIZ.wa}?text=${encodeURIComponent(m)}`;

export const LOGO_IMG = logoAsset;

const imgs = import.meta.glob('./assets/work/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default'
});

// File naming: Category__Short-title.jpg e.g. Aluminium__Sliding-window.jpg
export const GALLERY = Object.entries(imgs).map(([p, src]) => {
  const n = p.split('/').pop().replace(/\.[^.]+$/, '');
  const [c, t] = n.includes('__') ? n.split('__') : ['Projects', n];
  return {
    src,
    cat: c.replace(/-/g, ' '),
    title: t.replace(/-/g, ' ')
  };
});

const hero = import.meta.glob('./assets/hero/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default'
});
export const HERO = Object.values(hero);

const aboutImgs = import.meta.glob('./assets/about-craftsmanship.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default'
});
export const ABOUT_IMG = Object.values(aboutImgs)[0] || HERO[0] || '';

export async function sendEnquiry(f) {
  const u = import.meta.env.VITE_SUPABASE_URL,
    k = import.meta.env.VITE_SUPABASE_ANON_KEY;
  if (!u || !k) return { ok: false, fallback: true };
  try {
    const r = await fetch(`${u}/rest/v1/enquiries`, {
      method: 'POST',
      headers: {
        apikey: k,
        Authorization: `Bearer ${k}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify({
        name: f.name,
        phone: f.phone,
        email: f.email || null,
        requirement: f.requirement,
        message: f.message || null,
        location: f.location || null
      })
    });
    return { ok: r.ok };
  } catch {
    return { ok: false };
  }
}
