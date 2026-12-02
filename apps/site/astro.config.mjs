import { readdirSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Sitenin asıl adresi: canonical, paylaşım görselleri, site haritası ve robots.txt buradan üretilir.
// Farklı bir adres için SITE_URL ortam değişkeniyle verin.
const SITE = process.env.SITE_URL ?? 'https://birileriuretiyor.com';

// Türkçe ve İngilizce adresleri farklı olan sayfa çiftleri (site haritasında birbirine bağlanır)
const games = readdirSync(new URL('./src/content/games', import.meta.url)).map((f) => f.replace(/\.json$/, ''));
const pairs = [
  ['/', '/en/'],
  ['/oyunlar/', '/en/games/'],
  ['/hakkimizda/', '/en/about/'],
  ['/iletisim/', '/en/contact/'],
  ['/gizlilik/', '/en/privacy/'],
  ['/basin/', '/en/press/'],
  ...games.flatMap((s) => [
    [`/oyunlar/${s}/`, `/en/games/${s}/`],
    [`/oyunlar/${s}/gizlilik/`, `/en/games/${s}/privacy/`],
  ]),
];
const alternates = new Map();
for (const [tr, en] of pairs) {
  const links = [
    { lang: 'tr-TR', url: SITE + tr },
    { lang: 'en-US', url: SITE + en },
    { lang: 'x-default', url: SITE + tr },
  ];
  alternates.set(SITE + tr, links);
  alternates.set(SITE + en, links);
}

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' }, // CSS küçük (~15 KB); ayrı istek ilk çizimi bekletmesin // tüm adresler / ile biter; Cloudflare Pages'in davranışıyla aynı
  i18n: {
    defaultLocale: 'tr',
    locales: ['tr', 'en'],
    routing: { prefixDefaultLocale: false }, // TR: /  ·  EN: /en/
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize: (item) => ({ ...item, links: alternates.get(item.url) }),
    }),
  ],
});
