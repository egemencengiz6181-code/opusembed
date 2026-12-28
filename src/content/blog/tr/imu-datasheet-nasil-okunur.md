---
title: "IMU Datasheet Nasıl Okunur? Bias Kararlılığı, Gürültü Yoğunluğu ve Rastgele Yürüyüş"
seoTitle: "IMU Datasheet Nasıl Okunur? Bias Kararlılığı, Gürültü, ARW"
description: "IMU datasheet’indeki bias kararlılığı, rastgele yürüyüş, gürültü yoğunluğu, bant genişliği ve doğrusal olmama değerleri; örnek hesaplar ve sık yapılan birim hataları."
lang: tr
key: imu-datasheet
draft: true
seoSlug: imu-datasheet-nasil-okunur
category: engineering
date: 2026-12-02
tags: [IMU datasheet, bias kararlılığı, açı rastgele yürüyüşü, gürültü yoğunluğu, Allan varyansı, MEMS jiroskop]
cover: ../../../assets/blog/cover-imu-datasheet.jpg
coverAlt: "Bir MEMS jiroskobun Allan sapma grafiği: açı rastgele yürüyüşü eğimi, bias kararsızlığı minimumu ve hız rastgele yürüyüşü eğimi"
links:
  - { title: "OPUS-Inertial-R-L teknik özellikleri", href: "/inertial-sensing/type-r/opus-inertial-r-l#specs" }
  - { title: "Type-P / P28-EH teknik özellikleri", href: "/inertial-sensing/type-p/opus-inertial-p28-eh#specs" }
  - { title: "Type-G teknik özellikleri", href: "/inertial-sensing/type-g#specs" }
  - { title: "Dokümanlar ve indirmeler", href: "/resources" }
faq:
  - q: "Bir MEMS jiroskop için iyi bias kararlılığı ne kadardır?"
    a: "Tüketici sınıfı MEMS jiroskoplar genellikle onlarca °/h seviyesindedir. Endüstriyel sınıf MEMS parçalar tek haneli °/h değerlerine iner; OPUS R-L, P28-EH ve Type-G’deki 3 °/h bu aralığın iyi ucundadır. Taktik sınıf üniteler 1 °/h’in altına iner."
  - q: "Gürültü yoğunluğunu açı rastgele yürüyüşüne nasıl çeviririm?"
    a: "°/s/√Hz cinsinden gürültü yoğunluğunu 60 ile çarparsanız °/√h cinsinden ARW’yi bulursunuz. Örneğin 0,005 °/s/√Hz × 60 = 0,3 °/√h. İvmeölçer için µg/√Hz değerini 9,81 × 10⁻⁶ × 60 ile çarparak m/s/√h elde edersiniz."
  - q: "Bias kararlılığı ile bias hatası aynı şey mi?"
    a: "Hayır. Bias kararsızlığı, sabit sıcaklıkta tek bir çalışma boyunca bias’ın ne kadar gezindiğini anlatır. Pratikte gördüğünüz toplam bias hatası buna ek olarak açılıştan açılışa tekrarlanabilirliği ve sıcaklıkla değişimi de içerir; bunlar genellikle daha büyüktür."
  - q: "Bant genişliği ile veri çıkış hızı arasındaki fark nedir?"
    a: "Bant genişliği, sensörün iç filtrelemeden sonra gerçekten tepki verdiği frekans aralığıdır. Veri çıkış hızı ise size ne sıklıkla örnek gönderdiğidir. 500 Hz bant genişliğiyle 1 kHz çıkış gayet normaldir; 20 Hz bant genişliğiyle 1 kHz çıkış ise çoğunlukla aynı bilgiyi tekrar eder."
---

Bir IMU datasheet’i ilk bakışta tuhaf birimlerle dolu bir sayı duvarına benzer: °/h, °/√h, µg/√Hz, %FS. Çoğu önemlidir ama hepsi sizin uygulamanız için aynı derecede önemli değildir; birkaçı da yanlış okunduğunda ciddi para kaybettirir. Aşağıdaki anlatım, parçaları ilk kez karşılaştıran mühendislere bizim yaptığımız açıklamanın aynısı.

Örnek olarak kendi ürün spesifikasyonlarımızdaki jiroskop ve ivmeölçer değerlerini kullanacağız, çünkü en iyi onları biliyoruz. Yöntem her üreticide aynı şekilde işler.

## Önce ölçüm aralığına bakın, sonra unutun

Ölçüm aralığı, sensörün doyuma ulaşmadan ölçebildiği en yüksek açısal hız ya da ivmedir. EH parçalarımızda ±4000 °/s ve ±50 g, R-L’de ±4000 °/s ve ±15 g yazar.

Platformunuzun göreceği en kötü durumun üstünde pay bırakan bir aralık seçin; sadece ilgilendiğiniz hareketi değil, titreşim tepelerini ve darbeleri de hesaba katın. Sert bir inişte 20 ms boyunca doyuma giren bir jiroskop, yönelim çözümünü 20 ms’den çok daha uzun süre bozar.

Sonra aralık üzerine optimizasyon yapmayı bırakın. Geniş aralık bedava değildir: aynı sensörde daha geniş bir aralık ayarı genellikle daha kaba çözünürlük ve biraz daha fazla gürültü demektir. Firmware seçme imkânı veriyorsa (bizimkinde jiroskop ±125 °/s ile ±4000 °/s arasında ayarlanabiliyor) maksimuma değil, ihtiyacınız olana ayarlayın.

## Bias kararlılığı: Vitrindeki rakam

**Bias kararsızlığı** (çoğu zaman “in-run bias stability” olarak geçer), jiroskobun Allan sapma eğrisindeki en düşük noktadır. Sıcaklık sabitken ve sensöre dokunulmadığında bias’ın zamanla ne kadar gezindiğini anlatır.

Jiroskoplar için °/h, ivmeölçerler için µg cinsinden verilir. Bizim spesifikasyonlarımızda R-L, P28-EH ve Type-G jiroskobu için 3 °/h, ivmeölçer için modele göre 16 ile 50 µg arası yazar.

3 °/h pratikte ne demek? Jiroskobu hiçbir düzeltme yapmadan entegre etseydiniz, bu büyüklükteki bir bias dakikada 0,05° heading hatası eklerdi. Bir AHRS’te filtre bunun büyük kısmını yerçekimi ve manyetometreyle düzeltir; yani bu rakam asıl olarak, o referanslar yokken ya da güvenilmezken sensörün ne kadar süre idare edebileceğini anlatır.

İki uyarı:

- **Bu en iyi durumdur.** Sabit sıcaklıkta, sessiz bir masada, ısınmadan sonra ölçülür. Sizin platformunuz bunların hiçbiri değildir.
- **Toplam bias hatası bu değildir.** Açılıştan açılışa tekrarlanabilirlik ve sıcaklıkla bias değişimi genellikle çok daha büyüktür. Datasheet’te yoksa sorun. “Tüm çalışma aralığında sıcaklık kompanzasyonu” anlamlı bir satırdır; üreticinin bias’ı sıcaklık boyunca ünite ünite karakterize edip düzelttiği anlamına gelir.

İvmeölçerler için pratik bir kural var: 1 mg’lık artık bias, statik bir roll/pitch kestiriminde yaklaşık 0,06° eğim hatası üretir. Yani 20 µg’lık bias kararsızlığı AHRS doğruluğunu nadiren sınırlar. Sınırlayan, kalibrasyondan sonra ve sıcaklık boyunca kalan artık bias’tır.

## Gürültü yoğunluğu ve rastgele yürüyüş aynı şeyin iki hâli

**Gürültü yoğunluğu**, her örnekteki beyaz gürültüyü 1 Hz bant genişliğine normalize ederek anlatır. Birimi jiroskoplarda °/s/√Hz, ivmeölçerlerde µg/√Hz’dir.

**Açı rastgele yürüyüşü (ARW)**, aynı beyaz gürültünün bir açıya entegre edildiğinde ne yaptığını anlatır. Birimi °/√h’dir. **Hız rastgele yürüyüşü (VRW)** ise ivmeölçerdeki karşılığıdır, birimi m/s/√h.

Aralarında sabit bir dönüşüm vardır:

```
ARW [°/√h]   = gürültü yoğunluğu [°/s/√Hz] × 60
VRW [m/s/√h] = gürültü yoğunluğu [µg/√Hz] × 9,81e-6 × 60
```

Yani 0,005 °/s/√Hz gürültü yoğunluğuna sahip bir jiroskobun ARW’si yaklaşık 0,3 °/√h’dir. Bizim spesifikasyonlarımızda hem 0,005 °/s/√Hz hem de < 0,25 °/√h göreceksiniz. Birebir tutmazlar ve bu normaldir. ARW genellikle Allan sapma grafiğinden τ = 1 s noktasında okunur; gürültü yoğunluğu ise belirli bir frekans bandındaki spektrumdan gelir. İki ölçüm gürültüyü farklı ağırlıklandırır. Datasheet’teki iki rakam %20 farklıysa bu ölçüm yöntemidir. 5 kat farklıysa soru sorun.

ARW zamanın kareköküyle büyür. 0,25 °/√h ile bir dakikalık saf entegrasyondan sonra yalnızca gürültü yaklaşık 0,03° açı belirsizliği ekler; bir saat sonra 0,25°. Çoğu AHRS uygulamasında bu, bias katkısından çok daha küçüktür. Vitrindeki rakamın bias kararlılığı olmasının sebebi de bu.

### Gürültü yoğunluğundan gerçekte göreceğiniz gürültüye

Gürültü yoğunluğunu veri akışınızdaki RMS gürültüye çevirmek için etkin gürültü bant genişliğinin kareköküyle çarpın. Birinci dereceden bir alçak geçiren filtrede gürültü bant genişliği kesim frekansının yaklaşık 1,57 katıdır.

Örnek: 0,005 °/s/√Hz ve 100 Hz filtre, 0,005 × √157 ≈ 0,063 °/s RMS verir. Filtreyi 400 Hz’e açarsanız yaklaşık 0,125 °/s’ye, yani iki katına çıkar. Datasheet’teki her RMS gürültü değeri için “hangi filtre ayarında ölçüldü?” diye sormak bu yüzden yerinde bir sorudur.

## Allan sapma grafiği nasıl okunur?

Üretici size Allan sapma grafiğini veriyorsa (ya da birkaç saatlik statik kayıtla kendiniz ölçerseniz) yukarıdaki rakamların çoğunu doğrudan çıkarabilirsiniz:

1. **Sol taraf −½ eğimle iner.** Bu beyaz gürültüdür. τ = 1 s’deki değeri okuyun, °/s’den °/h’e çevirmek için 3600 ile çarpıp 60’a bölün: °/√h cinsinden ARW budur.
2. **Eğri düzleşip bir minimuma iner.** Minimum değeri 0,664’e bölerseniz bias kararsızlığını bulursunuz. Bunun gerçekleştiği τ değerine de dikkat edin; ortalama almanın fayda etmeyi bıraktığı zaman ölçeğini söyler.
3. **Sağ taraf +½ eğimle yükselir.** Bu hız rastgele yürüyüşüdür, bias’ın yavaş gezinmesidir. Erken başlıyorsa sensör sık dış düzeltmeye ihtiyaç duyar.

Sağ ucuna kadar pürüzsüz görünen grafikler genellikle saatlerce kayıt alınarak çizilmiştir. Kısa kayıtlar gürültülü kuyruklar verir; son dekadı fazla yorumlamayın.

## Doğrusal olmama, bant genişliği ve çıkış hızı

**Doğrusal olmama** (%FS), ölçüm aralığı boyunca düz bir doğrudan en büyük sapmadır. Kâğıt üzerinde küçük görünür, çarpınca öyle değildir. ±4000 °/s’lik bir jiroskopta %0,01 FS, en kötü durumda 0,4 °/s demektir. Bizim ivmeölçer spesifikasyonlarımızda %0,2 FS değeri < 25 g bölgesi için verilir; bu da 0,05 g eder. Yüksek dinamikli platformlarda bu değerler bias kararlılığından daha önemlidir.

**Örnekleme hızı, bant genişliği ve veri çıkış hızı** sürekli karıştırılan üç farklı şeydir:

- *Örnekleme hızı*, sensörün içindeki ADC’nin ne kadar hızlı çalıştığıdır (bizim jiroskop ve ivmeölçerlerimizde 2000 Hz).
- *Bant genişliği*, gerçek hareketin iç filtrelemeden ne kadarının sağ çıktığıdır (EH ve G parçalarında 500 Hz).
- *Veri çıkış hızı (ODR)*, arayüz üzerinden ne sıklıkla örnek aldığınızdır (P28-EH ve R-L’de 1 kHz’e kadar).

Bant genişliğinin görmeniz gereken hareketin rahatça üstünde, ODR’nin de gerçekten kullandığınız bant genişliğinin en az iki katı olmasını istersiniz. Coning ve sculling integralleri (genellikle Δθ, ΔV çıkışları olarak geçer) burada işe yarar: sensör yüksek iç hızda entegre eder ve biriken dönüş ile hız değişimini size daha düşük bir ODR’de, aradaki bilgiyi kaybetmeden verir.

## Birim tuzakları

Gördüğümüz karşılaştırma hatalarının çoğu mühendislikten değil birimlerden kaynaklanır:

- **°/h ile °/s.** 3600 kat fark. “0,001 °/s” bias, 3,6 °/h eder ve öyle yazıldığında çok daha az etkileyici görünür.
- **µg ile mg.** 1000 kat fark. Farklı üreticilerin ivmeölçerlerini karşılaştırırken iki kez kontrol edin.
- **√Hz ile √h.** 60 kat fark. Bazı üreticiler ARW’yi °/√h ile, bazıları gürültü yoğunluğunu °/s/√Hz ile verir; karşılaştırma tablolarında bu ikisi sık sık karışır.
- **Tipik ile maksimum.** MEMS datasheet’lerinin çoğu tipik değer verir. Bir güvenlik analizi için garanti edilen bir rakama ihtiyacınız varsa maksimum değer olup olmadığını sorun.
- **1σ ile tepe değer.** Gürültü değerleri genellikle 1σ RMS’tir. Tepeden tepeye değer kabaca altı kat büyüktür.

## Satın almadan önce kısa bir kontrol listesi

1. Ölçüm aralığı, darbeler dahil en kötü hareketin rahatça üstünde mi?
2. Bias kararlılığı, dış referans olmadan idare etmeniz gereken süre için yeterli mi?
3. Tüm sıcaklık aralığında bias ne kadar ve ünite tek tek kompanze ediliyor mu?
4. Gerçekte kullanacağınız filtre ayarında ne kadar RMS gürültü göreceksiniz?
5. Bant genişliği ve ODR kontrol döngünüz için yeterli mi, Δθ / ΔV çıkışları var mı?
6. Gürültü yoğunluğu ile ARW kabaca uyuşuyor mu (yaklaşık %20 ile %30 içinde)?
7. Her rakamın ölçüm koşulları belirtilmiş mi: sıcaklık, filtre ayarı, ısınma süresi?

Bir datasheet bu soruların çoğuna cevap veremiyorsa sensör yine de iyi olabilir; ama karakterizasyonu siz yapmak zorunda kalırsınız. Ürün spesifikasyonlarımız, firmware arayüz dokümanlarımız ve geliştirme kiti kılavuzlarımız [indirmeler sayfasında](/tr/resources). Bu rakamların herhangi birini kendi uygulamanız için mühendislerimizle birlikte gözden geçirebilirsiniz.
