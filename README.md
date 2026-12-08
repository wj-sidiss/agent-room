# AgentRoom

*(Ajan Odası)*

Kodlama işlerini **ücretsiz yapay zekâ ajanlarına** yaptıran, bilgisayarında çalışan küçük bir panel.
Bir iş yazarsın; ücretsiz bir karar modeli işi parçalara böler ve her parçaya bir ajan seçer.
Sen planı onaylarsın, ajanlar aynı anda çalışır, sonra Codex denetler, en sonda da Claude kontrol eder.

```
İstek → Karar modeli (böler, ajan seçer) → Sen onaylarsın → Ücretsiz ajanlar → Codex denetim → Claude son kontrol
```

- Bir ajanın kotası biterse iş otomatik olarak sıradakine geçer.
- Ek paket yok, yalnızca Node.js ile çalışır. Her şey senin bilgisayarında kalır (`127.0.0.1`).
- Yalnızca **Windows** üzerinde denendi.

## Gerekenler

| Araç | Ne için | Ücret |
|---|---|---|
| [Node.js](https://nodejs.org) 20+ | Paneli çalıştırır | Ücretsiz |
| [Antigravity CLI](https://antigravity.google) (`agy`) | En güçlü ücretsiz kodlayıcı | Google hesabıyla ücretsiz plan |
| [OpenCode](https://opencode.ai) (`npm i -g opencode-ai`) | 11 ücretsiz model (MiMo, DeepSeek, Nemotron, SubQ, HY4 ve diğerleri), karar modeli | Ücretsiz modeller |
| [Ollama](https://ollama.com) + `ollama pull qwen2.5-coder:7b` | Yerel, sınırsız; yalnızca metin üretir | Ücretsiz |
| Codex (ChatGPT masaüstü uygulaması) | Denetim aşaması | ChatGPT aboneliği |
| [Claude Code](https://claude.com/claude-code) (`npm i -g @anthropic-ai/claude-code`) | Son kontrol | Claude aboneliği |

Odada toplam 13 ücretsiz işçi var: Antigravity, OpenCode'un 11 anahtarsız ücretsiz modeli ve yerel Ollama. Ücretsiz modellerin listesi zamanla değişir; açılmayan model atlanır, iş sıradakine geçer.

Hepsi zorunlu değil. Kurulu olmayan ajan panelde "kurulu değil" görünür ve atlanır.
Her aracı bir kez kendi komut satırında açıp giriş yapman gerekir.

## Kurulum ve çalıştırma

```bash
git clone https://github.com/wj-sidiss/agent-room.git
cd agent-room
node server.js
```

Ya da `baslat.bat` dosyasına çift tıkla. Sonra tarayıcıda aç:

- **http://127.0.0.1:4545/oda** — AgentRoom: yeni iş, plan onayı, iş akışı, ajanların canlı kaydı
- **http://127.0.0.1:4545** — Tek görev paneli

## Komut satırından

```powershell
# Karar modeline planlat (plan onay bekler, ajanlar başlamaz)
.\gorev-gonder.ps1 -Planla "Fiyat hesaplayıcıya indirim ekle ve testlerini yaz" -Klasor C:\projem

# Planı onayla ve başlat
.\gorev-gonder.ps1 -Onayla <planId>

# Tek görev gönder, bitmesini 5 dk bekle
.\gorev-gonder.ps1 -Gorev "README'deki yazım hatalarını düzelt" -Klasor C:\projem -Bekle 300

# Görevleri listele / bir görevin durumuna bak
.\gorev-gonder.ps1 -Liste
.\gorev-gonder.ps1 -Durum <gorevId>
```

## Ajanlara verilen yardımcı kaynaklar

Her görev istemine `kaynaklar/` klasöründeki dört araç eklenir. Ajan gerekirse kullanır; hiçbiri kurulum ya da anahtar istemez.

| Araç | Ne yapar | Kaynak |
|---|---|---|
| `kaynaklar/humanizer/SKILL.md` | Metindeki yapay zekâ kalıplarını ("X değil Y", tek satırlık kapanış, zorlama üçlü) temizleme kuralları | [humanizer](https://github.com/blader/humanizer), MIT, değiştirilmeden |
| `node kaynaklar/tasarim-md.js <marka> <klasör>` | 130+ markanın tasarım dilini (DESIGN.md) indirir; `--liste` | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md), MIT |
| `node kaynaklar/belge-oku.js <dosya>` | PDF, Word, Excel, PowerPoint → Markdown | [MarkItDown](https://github.com/microsoft/markitdown), MIT; depoda yok, `markitdown` ya da `uvx` varsa çağrılır |
| `node kaynaklar/dokuman.js <kütüphane> "<soru>"` | Kütüphanenin güncel dokümanı (eski/uydurma API yazılmasın) | [Context7](https://github.com/upstash/context7), MIT; anahtarsız REST API |

Yalnızca metin üreten ajana (Ollama) yalnızca yazım kuralı gider. Bu dört dosya [Otopilot](https://github.com/wj-sidiss/otopilot)'ta `araclar/` altında da aynıdır.

## Dikkat

- Ajanlar çalışma klasöründe **onay sormadan dosya yazar**. Önemli projelerde işe başlamadan önce git ile commit al.
- Görev kayıtları ve sonuçlar (`gorevler.json`, `isler.json`, `planlar.json`, `sonuclar/`, `calisma/`) yerelde kalır ve repoya girmez.
- Ücretsiz planların koşulları değişebilir. Bir aracın ücretli olup olmadığını kendin kontrol et.

## Test

```bash
node --test planlayici.test.js kaynaklar/kaynaklar.test.js
```

## Lisans

[MIT](LICENSE)
