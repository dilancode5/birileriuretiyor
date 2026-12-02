// Site genelindeki iletişim bilgileri — tek yerden değiştirin.
export const contact = {
  // E-posta adresi belirlenince buraya yazın (ör. merhaba@birileriuretiyor.com).
  // Boş kaldıkça sitede e-posta satırı gösterilmez.
  email: 'info@birileriuretiyor.com',
  instagram: { handle: '@birileriuretiyor', url: 'https://www.instagram.com/birileriuretiyor/' },
  tiktok: { handle: '@birileriuretiyor', url: 'https://www.tiktok.com/@birileriuretiyor' },
};

// Oyun alt sitelerinin adresi: https://<slug>.birileriuretiyor.com
export const gameUrl = (slug: string) => `https://${slug}.birileriuretiyor.com`;
