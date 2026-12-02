# birileriuretiyor (BU)

**Bağımsız oyun stüdyosu BU'nun web sitesi** · [birileriuretiyor.com](https://birileriuretiyor.com)

Stüdyonun oyunlarını tanıttığı, iki dilli (Türkçe / İngilizce), tamamen statik bir site. Oyun sayfaları, gizlilik politikaları, basın kiti ve arama motoru bilgileri tek bir içerik klasöründen üretilir; yeni bir oyun eklemek için bir JSON dosyası yazmak yeterli.

![Ana sayfa](docs/ana-sayfa.jpg)

![Oyun sayfası (koyu tema)](docs/oyun-sayfasi.jpg)

> *English: The website of BU, an independent game studio. A fully static, bilingual (TR/EN) Astro site where game pages, privacy policies, the press kit and SEO metadata are all generated from a single content folder. Deployed to Cloudflare Workers static assets.*

## Öne çıkanlar

- **İçerikten üretilen sayfalar:** Her oyun `apps/site/src/content/games/<slug>.json` dosyasıdır. Şema (Zod) bu dosyayı derleme sırasında denetler; oyun sayfası, oyun kartları, gizlilik sayfası, site haritası ve basın kiti bu dosyadan oluşur.
- **İki dil:** Türkçe `/`, İngilizce `/en/`. Her sayfa çifti `hreflang` ile birbirine bağlı. Dile göre ekran görüntüsü ve App Store bağlantısı seçiliyor.
- **Arama motorları:** Sayfaya özel başlık ve açıklamalar, `canonical`, Open Graph görselleri, `VideoGame` ve `Organization` JSON-LD, çift dilli site haritası, `robots.txt`.
- **Güvenlik:** Content-Security-Policy, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` (`apps/site/public/_headers`). İçerik alanları şemayla sınırlı; dışarıdan gelen hiçbir veri sayfaya basılmıyor.
- **Tasarım sistemi:** `packages/brand` paketi logo, renk değişkenleri, yazı tipleri (Archivo + Inter, kendi sunucumuzdan) ve cihaza uyan açık/koyu temayı sağlar.
- **Erişilebilirlik:** İçeriğe atla bağlantısı, ekran okuyucu metinleri, en az 44 px dokunma alanları, hareketi azaltma tercihine uyan animasyonlar.
- **Araçlar:**
  - `apps/site/scripts/covers.mjs`: Oyun kapaklarını tek bir şablondan üretir (headless Chrome).
  - `scripts/press-kit.sh`: Basın kiti ZIP'ini içerikten yeniden oluşturur.
- **Sürekli entegrasyon:** GitHub Actions her gönderimde tip kontrolü yapar, siteyi derler ve önemli çıktı dosyalarını denetler.

## Teknolojiler

[Astro 7](https://astro.build) · TypeScript · Zod içerik koleksiyonları · `@astrojs/sitemap` · npm workspaces · Cloudflare Workers (statik dosyalar) · GitHub Actions

## Yapı

```
apps/site/                 Web sitesi (Astro)
  src/content/games/       Oyun verileri (JSON, şemalı)
  src/content/privacy/     Gizlilik politikaları (Markdown, TR/EN)
  src/views/               Sayfa görünümleri (iki dil aynı görünümü kullanır)
  src/components/          Header, footer, oyun kartı, App Store rozeti
  src/i18n/ui.ts           Arayüz metinleri ve adresler
  public/_headers          Güvenlik ve önbellek başlıkları
packages/brand/            Logo, renkler, yazı tipleri, tema
scripts/press-kit.sh       Basın kiti
wrangler.jsonc             Cloudflare Workers ayarı
```

## Çalıştırma

Node 24 gerekir (`.nvmrc`).

```sh
npm install
npm run dev                  # http://localhost:4321
npm run build                # apps/site/dist
npm run check -w apps/site   # tip kontrolü
```

## Yeni oyun eklemek

1. `apps/site/src/content/games/<slug>.json` dosyasını oluştur (mevcut oyunları örnek al).
2. Kapak ve ekran görüntülerini `apps/site/src/assets/games/` içine koy.
3. Gizlilik politikasını `apps/site/src/content/privacy/<slug>/tr.md` ve `en.md` olarak yaz.
4. Oyun sayfası, gizlilik sayfası ve site haritası kendiliğinden oluşur; basın kiti için `npm run press-kit`.

## Hak ve izinler

Bu depo portfolyo amacıyla paylaşılmıştır. Logo, oyun görselleri, ekran görüntüleri ve metinler BU'ya (birileriuretiyor) aittir; izinsiz kullanılamaz. App Store rozeti Apple Inc.'e aittir.

İletişim: [info@birileriuretiyor.com](mailto:info@birileriuretiyor.com) · Instagram / TikTok [@birileriuretiyor](https://www.instagram.com/birileriuretiyor/)
