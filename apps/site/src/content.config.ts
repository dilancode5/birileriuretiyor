import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const localized = z.object({ tr: z.string(), en: z.string() });
const localizedList = z.object({ tr: z.array(z.string()), en: z.array(z.string()) });
const feature = z.object({ title: z.string(), text: z.string() });
const store = z.union([z.url(), z.literal('soon')]).optional(); // adres, "soon" ya da yok

// Her oyun: src/content/games/<slug>.json — dosya adı = alt alan adı (slug.birileriuretiyor.com)
const games = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/games' }),
  schema: ({ image }) => z.object({
    name: z.string(),
    url: z.url().optional(),   // geçici adres; boşsa <slug>.birileriuretiyor.com kullanılır
    tagline: localized,                 // kartta görünen kısa tanıtım
    genre: localized,                   // ör. Bulmaca / Puzzle
    seoTitle: localized.optional(),     // Google'da görünen başlık (yoksa oyun adı)
    seoDescription: localized.optional(), // Google'da görünen açıklama (yoksa tagline)
    status: z.enum(['live', 'soon']),   // live: oynanabilir, soon: yakında
    featured: z.boolean().default(false),
    order: z.number().default(100),     // küçük olan önce
    cover: image().optional(),          // 16:10 kapak görseli (yoksa marka geçişi kullanılır)
    colors: z.tuple([z.string(), z.string()]).optional(), // kapak yoksa geçiş renkleri
    coverAlt: localized.optional(),     // oyunlar sayfasındaki kapağın alt metni (src/assets/covers/<slug>.webp)
    coverColor: z.string().optional(),  // o kapak dosyası yoksa gösterilen düz renk
    chips: localizedList.optional(),    // öne çıkan kartta bilgi çipleri, ör. "2+ kişi"
    web: z.boolean().default(true),     // tarayıcıda oynanıyor mu
    googlePlay: store,
    appStore: store,
    sample: z.boolean().default(false), // örnek veri

    // --- Oyun sayfası ---
    about: localizedList,                                        // paragraflar
    features: z.object({ tr: z.array(feature), en: z.array(feature) }), // öne çıkanlar / nasıl oynanır
    screenshots: z.array(image()).default([]),
    screenshotsEn: z.array(image()).optional(), // İngilizce sayfada gösterilecek ekran görüntüleri (yoksa screenshots)
    players: localized,                 // ör. "1 oyuncu" / "2+ oyuncu, online"
    languages: z.array(z.enum(['tr', 'en'])).default(['tr']), // oyunun arayüz dili
    price: localized,                   // ör. "Ücretsiz"
    devices: localized,                 // ör. "Telefon ve bilgisayar"
  }),
});

// Gizlilik politikaları: src/content/privacy/<slug>/<tr|en>.md  (slug "site" = ana sitenin politikası)
const privacy = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/privacy' }),
  schema: z.object({
    title: z.string(),
    updated: z.coerce.date(),           // yürürlük / son güncelleme tarihi
  }),
});

export const collections = { games, privacy };
