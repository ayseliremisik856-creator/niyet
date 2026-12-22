# Niyet · Niyetle bileşen seçen MVP

Aysel İrem Işık · YZM381 Deneyim · Ödev 8

[Canlı uygulama](https://ayseliremisik856-creator.github.io/niyet/) · [Demo videosu](demo.mp4)

Bir arayüz tasarlarken kullanıcının ne yapmak istediğini Türkçe yazın. **Bileşen seç** düğmesi bir kontrol önerir, seçimin gerekçesini açıklar ve örnek veriyle denemenizi sağlar. İsterseniz hazır niyetlerden birini seçin.

## Kurulum

ZIP’i çıkarın ve index.html dosyasını tarayıcıda açın. Derleme, internet, üyelik veya API anahtarı gerekmez. Masaüstünde ve mobilde kullanılabilir. Kod, yazılan metni herhangi bir servise iletmez.

## Karar örnekleri

| Kullanıcının amacı | Öneri | Deneme |
|---|---|---|
| Birden fazla ilgi alanı seçmek | Onay kutuları | Tasarım ve Yazılım aynı anda seçilebilir. |
| Teslimat yöntemlerinden birini seçmek | Radyo düğmeleri | İkinci seçim ilkini kaldırır. |
| 81 il arasından birini bulmak | Aramalı liste | izmi yazıp İzmir’i seçin. |
| Bildirimleri açıp kapatmak | Anahtar | Açık ve kapalı durumları arasında geçin. |
| Bütçe sınırı belirlemek | Kaydırıcı | Ok tuşlarıyla 50 TL adımları deneyin. |
| Randevu tarihi belirlemek | Tarih seçici | Tarayıcının yerel takviminden bir tarih seçin. |
| Taslağı silmek | Onay iletişim kutusu | Vazgeç, sil ve geri al akışlarını deneyin. |

## İşleyiş

engine.js Türkçe büyük-küçük harfleri, aksanları ve noktalama işaretlerini normalleştirir. Kurallarla niyeti sınıflandırır. Uzun listelerde tek seçim için arama önceliklidir. Tekli ve çoklu seçim birlikte istenirse veya ipucu yoksa netleştirme sunulur. app.js öneriyi gerçek HTML kontrollerine dönüştürür. Her örnekte seçim sonucu anında görünür.

## Sınırlar ve test

Bu sürüm yerel kurallarla çalışır. Serbest dilde tüm olumsuzlukları ve birden fazla görevi yorumlayamaz. Yedi seçenek eşiği prototip tercihidir. Önizlemeler sabit örnek veriler içerir. Gerçek rezervasyon, ödeme, silme veya cihaz ayarı değişikliği yapılmaz.

Node.js ile `node test.cjs` komutu niyet testlerini çalıştırır. Tarayıcı testi için Playwright kurulu bir geliştirme ortamında `node browser-test.cjs` çalıştırın. Test yedi bileşeni, belirsiz niyeti, klavyeyle kullanımı ve 390 px mobil genişliği kontrol eder.

## Yapay zekâ beyanı

ChatGPT (Codex) ile fikir geliştirme, kuralların yazımı, tasarım, kodlama, test, demo kaydı ve dokümantasyon gerçekleştirildi. Uygulama çalışırken bir dil modeli çağrılmaz.
