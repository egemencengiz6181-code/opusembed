---
title: "BLE ile İç Mekân Konumlandırma: RTLS’te RSSI ve IMU Ölü Hesap Birlikte Nasıl Çalışır?"
seoTitle: "BLE İç Mekân Konumlandırma (RTLS): RSSI ve IMU ile Ölü Hesap"
description: "BLE RSSI tek başına neden zıplayan konumlar verir, IMU ile ölü hesap bunu nasıl düzeltir, UWB ile farkı nedir ve BLE RTLS kurmadan önce neler planlanmalı?"
lang: tr
key: ble-rtls
draft: true
seoSlug: ble-ic-mekan-konumlandirma-rtls
category: indoor
date: 2026-12-16
tags: [iç mekân konumlandırma, RTLS, BLE, RSSI, ölü hesap, varlık takibi]
cover: ../../../assets/misc/indoor-scene.jpg
coverAlt: "OPUS-Indoor etiketi takan depo çalışanları ve konum yazılımında gösterilen canlı konumları"
links:
  - { title: "OPUS-Indoor RTLS (Type-E, Type-F)", href: "/indoor-positioning" }
  - { title: "İç Mekân Konumlandırma genel bakış (PDF)", href: "/docs/OPUS-Embedded_Solutions-Overview-Indoor_2026.pdf" }
  - { title: "Online toplantı planlayın", href: "/online-meetings" }
faq:
  - q: "BLE ile iç mekân konumlandırma ne kadar hassastır?"
    a: "BLE RSSI sistemleri genellikle 1 ile 5 m aralığında anılır; sonuç gateway yoğunluğuna, binaya ve hareket algılama kullanılıp kullanılmadığına çok bağlıdır. IMU tabanlı ölü hesap eklemek esas olarak zıplamaları ortadan kaldırır ve izin gerçek hareketi takip etmesini sağlar; bu da ham hata rakamı kadar önemlidir."
  - q: "İç mekân takibi için BLE mi UWB mi daha iyi?"
    a: "UWB 10 ile 30 cm’ye iner ama daha yoğun ve daha pahalı altyapı, etikette de daha fazla güç ister. BLE daha ucuzdur, pilde daha uzun gider ve oda, koridor ya da bölge seviyesindeki sorular için yeterince doğrudur. Seçimi datasheet’teki en iyi doğruluğa göre değil, cevaplamanız gereken soruya göre yapın."
  - q: "Ölü hesap (dead reckoning) RTLS’e ne katar?"
    a: "Ölü hesap, etiketteki ivmeölçer ve jiroskobu kullanarak son radyo güncellemesinden beri etiketin ne kadar ve hangi yönde hareket ettiğini kestirir. Füzyon filtresi bunu RSSI aykırı değerlerini reddetmek, izi yumuşatmak ve etiket hareketsizken konumu sabit tutmak için kullanır."
  - q: "RTLS tahliyede işe yarar mı?"
    a: "Evet. Alarm çaldığında herkesin nerede olduğunu biliyorsanız, kimin hâlâ içeride ve hangi alanda olduğunu görürsünüz. OPUS-Indoor Type-F ayrıca hareket ederken iç mekân hava kalitesini ölçer; yaklaşan yazılım sürümleri konum tabanlı erken uyarı ve tahliye alarmları ekliyor."
---

İç mekân takip projelerinin çoğu aynı şekilde başlar. Biri birkaç BLE beacon dener, kat planında noktalar belirir, sonra etiketi taşıyan kişi yerinden kıpırdamadığı hâlde noktaların her birkaç saniyede iki üç metre zıpladığını izler.

Bu titreme yazılımdaki bir hata değildir; alınan sinyal gücünün bina içinde yaptığı şey budur. Pratikte iyi çalışan çözüm, her şeyi radyodan beklemeyi bırakıp yükün bir kısmını etiketteki ataletsel sensöre vermektir. OPUS-Indoor etiketlerimizin arkasındaki yaklaşım bu; bu yazıda neden işe yaradığını anlatıyoruz.

## BLE RSSI ile konumlandırma nasıl çalışır?

Bir BLE etiketi saniyede birkaç kez kısa bir paket yayınlar (advertising). Binanın çeşitli noktalarına monte edilen gateway’ler bu paketi duyar ve alınan sinyal gücü göstergesini (RSSI) dBm cinsinden raporlar. Prensipte sinyal ne kadar güçlüyse etiket o kadar yakındır.

Genelde kullanılan model, log-mesafe yol kaybı denklemidir:

```
RSSI(d) = RSSI(1 m) − 10 · n · log10(d)
```

*RSSI(1 m)*, bir metredeki sinyal gücüdür ve her etiket tipi için bir kez ölçülür. *n* yol kaybı üssüdür: boş uzayda 2, içinde insan, raf ve duvar olan binalarda tipik olarak 2,5 ile 4 arası.

Üç ya da daha fazla gateway’den gelen mesafe kestirimleriyle trilaterasyon yapıp konum bulabilirsiniz. Alternatif olarak *fingerprinting* yönteminde kurulum sırasında bilinen noktalardaki RSSI desenlerini kaydeder, sonra bunlarla eşleştirirsiniz. Gerçek sistemlerin çoğu ikisini karışık kullanır; metre seviyesinde doğruluğun önemli olmadığı yerlerde de daha basit bir bölge mantığı (“en güçlü gateway kazanır”) devreye girer.

## RSSI tek başına neden gürültülüdür?

Denklem temiz ama bina öyle değil. Üç etki baskındır:

- **Çok yollu yayılım (multipath).** Sinyal gateway’e zeminden, raflardan ve tavandan sekerek birkaç farklı yoldan ulaşır. Bu kopyalar tam konuma göre birbirini güçlendirir ya da söndürür; etiketi 10 cm oynatmak RSSI’yi birkaç dB değiştirebilir.
- **Vücut gölgelemesi.** İnsan vücudu 2,4 GHz enerjiyi iyi soğurur. Göğüste taşınan bir etiket, kişi sırtını gateway’e döndüğünde çok farklı okunur; fark çoğu zaman 5 dB ya da daha fazladır.
- **Ortam değişiklikleri.** Koridora bir forklift park eder, bir kapı kapanır, bir palet gelir. Gün içinde radyo haritası kayar.

Şimdi birkaç dB’nin mesafe için ne anlama geldiğine bakalım. n = 2 iken 6 dB’lik hata mesafede iki kat demektir: 5 m uzaktaki bir etiket 2,5 m ya da 10 m okunur. Ortalama almak yardımcı olur ama gecikme de ekler; hareket eden kişi geriden geliyormuş ve köşeleri kesiyormuş gibi görünür.

## IMU devreye girdiğinde

Etiketin içindeki küçük bir MEMS ivmeölçer ve jiroskop, radyonun söyleyemediği şeyleri söyler:

- **Etiket hareket ediyor mu?** Görünen titremenin büyük kısmını tek başına bu soru ortadan kaldırır. IMU etiketin durduğunu söylediğinde filtre her RSSI dalgalanmasını takip etmek yerine konumu sabit tutabilir. Etiket hareketsizken daha seyrek yayın yapabilir; bu da pil ömrünü uzatır.
- **Ne kadar hareket etti?** İnsanlarda adım algılama ve adım uzunluğu kestirimi kat edilen mesafeyi verir. Araba ya da forkliftlerde ivme ve hareket süresi aynı işi daha kaba şekilde görür.
- **Hangi yöne?** Jiroskop kısa sürelerde dönüşleri doğru izler. Bina içinde uzun süreli mutlak heading daha zordur, çünkü çelik yapılar manyetometreyi bozar; ama filtrenin yalnızca radyo güncellemeleri arasındaki kısa süreli heading’e ihtiyacı vardır.

Buna **ölü hesap (dead reckoning)** denir: yeni konumu, bilinen son konuma ölçülen hareketi ekleyerek kestirmek. Tek başına kayar, çünkü adım uzunluğu ve heading’deki küçük hatalar birikir. RSSI ile birleşince çok iyi çalışır. Radyo kaymayı durduran mutlak referansı verir; IMU ise izi yumuşatan kısa süreli hareket bilgisini verir ve filtrenin fiziksel olarak imkânsız RSSI okumalarını (etiket neredeyse hiç kıpırdamamışken yarım saniyede 4 m’lik bir zıplama gibi) reddetmesini sağlar.

Filtre diliyle söylersek, tahmin adımını IMU, düzeltme adımını RSSI yürütür. Sonuçta raf aralarından kestirme geçen değil, kişiyi köşelerde takip eden bir iz elde edersiniz.

## BLE, UWB ve Wi-Fi: Dürüst bir karşılaştırma

| | BLE RSSI + IMU | UWB | Wi-Fi tabanlı |
| --- | --- | --- | --- |
| Tipik doğruluk | Metre seviyesi, bölge ve koridor | 10 – 30 cm | Birkaç metre |
| Altyapı maliyeti | Düşük | Daha yüksek (yoğun anchor, hassas kurulum) | Mevcut erişim noktalarını kullanır |
| Etiket pil ömrü | Uzun | Daha kısa | En kısa (ya da telefon kullanır) |
| En uygun olduğu iş | Kişi ve varlık akışı, bölgeler, güvenlik, kullanım oranı | Hassas alet ya da araç konumu, çarpışma bölgeleri | Wi-Fi’ın zaten olduğu yerlerde kaba konum |

Evrensel bir kazanan yok. Soru “bu alet hangi bölmede, 20 cm hassasiyetle?” ise UWB maliyetine değer. Soru “C bölgesinde kim var, bu araba yükleme rampasında ne kadar bekledi, doğu kanadında hâlâ biri var mı?” ise hareket algılamalı BLE bu soruları çok daha düşük fiyat ve pil bütçesiyle cevaplar.

## Kurulumu planlarken

Gerçek sahalarda öğrendiğimiz bazı şeyler:

1. **Önce soruyu yazın.** Oda seviyesi, koridor seviyesi ve metre seviyesi takip çok farklı gateway yoğunlukları ister. Doğruluğu gereğinden fazla istemek bütçeyi şişirmenin en hızlı yoludur.
2. **Montajdan önce keşif yapın.** Metal raflar, soğuk odalar ve asansör boşlukları yayılımı çok değiştirir. Bir test etiketiyle kısa bir yürüyüş, kapsamanın zayıf olduğu yerleri gösterir.
3. **Gateway’leri baş hizasının üstüne ve metal yüzeylerden uzağa monte edin.** Doğrudan çelik bir kolona tutturulan gateway’in bir tarafı bozulur.
4. **Gerçek etiketlerle, gerçek insanlar üzerinde kalibre edin.** Boyun askısındaki etiket, raf üzerindekinden farklı davranır.
5. **Koordinatın değer katmadığı yerlerde bölge kullanın.** Her alana x/y konumu gerekmez. “10:42’de soğuk depoya girdi” bilgisi çoğu zaman haritadaki bir noktadan daha kullanışlıdır.
6. **Pil değişimini ilk günden planlayın.** Harekete duyarlı yayın yardımcı olur ama sonunda birinin pilleri değiştirmesi gerekir.

## Konumun ötesi: Hava kalitesi ve tahliye

Konum, o konumda ne olup bittiğiyle birleştiğinde çok daha değerli hâle gelir. **OPUS-Indoor Type-F** etiketimiz Type-E ile aynı BLE RSSI ve ölü hesap yöntemini kullanır; buna ek olarak bina içinde dolaşırken iç mekân hava kalitesini ölçer. Etiketi taşıyan her kişi ya da araba mobil bir sensöre dönüşür; böylece hava kalitesini sabit bir sensörün bulunduğu yerde değil, insanların gerçekten bulunduğu yerde görürsünüz.

Bu da doğrudan güvenliğe bağlanır. Alarm çaldığında kimin hâlâ içeride ve hangi alanda olduğunu bilmek, tahliye ekibinin tam olarak ihtiyaç duyduğu bilgidir. OPUSLocatorSoftware’in yaklaşan sürümleri; mevcut sensör yapılandırma, gateway yapılandırma ve canlı konum ekranlarının üzerine gerçek zamanlı, konum tabanlı erken uyarı ve tahliye alarmları ekliyor.

Bu tür sistemlerin tipik kullanıldığı yerler endüstriyel tesisler, lojistik merkezleri ve depolar, hastaneler, oteller ve orta ile büyük ölçekli ofislerdir. Böyle bir proje planlıyorsanız bize kat planınızı ve neyi bilmek istediğinizi anlatan bir cümle gönderin. Ölçeklendirmeden önce sonucu görebilmeniz için bir yerleşim ve pilot alan önerelim.
