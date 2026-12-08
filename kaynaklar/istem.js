// Ajan istemine eklenen "yardimci kaynaklar" notu. Ajanlar baska klasorde calistigi icin yollar mutlak verilir.
// Komut calistiramayan (yalniz metin ureten) ajana yalniz yazim kurali gider.
'use strict';
const path = require('path');

const KOK = __dirname;

function kaynakNotu({ metinSadece = false, kok = KOK } = {}) {
  const yol = (f) => path.join(kok, f);
  const satirlar = [
    `- Metin yazıyorsan (README, açıklama, mail, rapor, kullanıcıya görünen yazı): ${yol('humanizer/SKILL.md')} dosyasındaki yapay zekâ kalıplarından kaçın ("X değil Y" karşıtlığı, tek satırlık kapanış, zorlama üçlü, her yere tire, şişirme). Gerçekleri, adları, rakamları değiştirme.`,
  ];
  if (!metinSadece) {
    satirlar.push(
      `- Arayüz/sayfa tasarlıyorsan ve görev bir marka stili istiyorsa: node "${yol('tasarim-md.js')}" <marka> <klasör> o markanın DESIGN.md dosyasını indirir (--liste ile 130+ marka). Stili ona göre kur; logo ve marka adını kopyalama.`,
      `- Girdi PDF/Word/Excel/PowerPoint ise: node "${yol('belge-oku.js')}" <dosya> Markdown'a çevirir (MarkItDown yoksa kurulum komutunu yazar; kendin kurma).`,
      `- Bir kütüphanenin API'sinden emin değilsen: node "${yol('dokuman.js')}" <kütüphane> "<soru>" güncel dokümanı getirir (Context7, anahtarsız). Eski ya da uydurma API yazma.`,
    );
  }
  return `\n\nYardımcı kaynaklar (gerekirse kullan, gerekmiyorsa atla):\n${satirlar.join('\n')}`;
}

module.exports = { kaynakNotu };
