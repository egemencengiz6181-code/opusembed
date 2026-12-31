---
title: "IMU, AHRS ve INS Arasındaki Fark Nedir? Hangisini Seçmelisiniz?"
seoTitle: "IMU, AHRS ve INS Farkı Nedir? Doğru Sensörü Seçme Rehberi"
description: "IMU, VRU, AHRS ve INS sade bir dille: her biri ne verir, nerede kayar ve drone, robot ya da araç projeniz için doğru sensörü nasıl seçersiniz?"
lang: tr
key: imu-ahrs-ins
draft: true
seoSlug: imu-ahrs-ins-farki
category: fundamentals
date: 2026-11-18
tags: [IMU, AHRS, INS, GNSS-INS, VRU, sensör füzyonu]
cover: ../../../assets/blog/cover-imu-ahrs-ins.jpg
coverAlt: "Yan yana duran OPUS dayanıklı IMU, SMD AHRS modülü ve GNSS/INS modülü; IMU, AHRS ve INS etiketleriyle"
links:
  - { title: "Type-P SMD IMU / AHRS", href: "/inertial-sensing/type-p" }
  - { title: "OPUS-Inertial-R-L dayanıklı IMU / VRU", href: "/inertial-sensing/type-r/opus-inertial-r-l" }
  - { title: "Type-G GNSS-INS", href: "/inertial-sensing/type-g" }
  - { title: "Ürün seçici", href: "/inertial-sensing/product-selector" }
faq:
  - q: "AHRS ile IMU aynı şey mi?"
    a: "Hayır. IMU açısal hızı ve ivmeyi (çoğu zaman manyetik alanı da) ölçer. AHRS bu ölçümleri bir füzyon filtresinden geçirip roll, pitch ve heading üretir. Her AHRS’in içinde bir IMU vardır ama tek başına bir IMU size yönelim vermez."
  - q: "INS, GPS olmadan çalışır mı?"
    a: "Çalışır ama sınırlı bir süre. GNSS kesildiğinde INS konum ve hızı IMU verisiyle hesaplamaya devam eder; ancak hata kabaca zamanın karesiyle büyür. MEMS sensörlerde bu, saatler değil saniyeler ile bir dakika arası kullanılabilir ölü hesap demektir."
  - q: "VRU nedir?"
    a: "Dikey referans birimi (VRU), yerçekimini referans alarak yalnızca roll ve pitch verir. Manyetometre kullanmadığı için mutlak heading vermez; aynı sebeple manyetik bozulmalardan da etkilenmez."
  - q: "Heading için manyetometre şart mı?"
    a: "GNSS yokken mutlak heading istiyorsanız genellikle evet. Motor, çelik yapı veya yüksek akım yakınında manyetometre bozulur; bu yüzden birçok platform araç hareket etmeye başladığında GNSS tabanlı heading’e geçer."
---

Hemen her hafta bir müşteriden bu sorunun bir versiyonunu duyuyoruz: *“Bize IMU mu lazım, AHRS mi, yoksa INS mi?”* Ürün listelerinde bu terimler gelişigüzel kullanılıyor ve aynı etiketi taşıyan iki sensör bambaşka işler yapabiliyor. Biz konuyu müşterilerimize nasıl anlatıyorsak burada da öyle anlatalım; kararı asıl belirleyen sayılarla birlikte.

Kısa cevap şu: **IMU hareketi ölçer, AHRS bu ölçümü yönelime çevirir, INS ise konum ve hıza.** Her adım biraz daha hesap yükü ve yeni bir kayma (drift) kaynağı ekler.

## IMU aslında neyi ölçer?

Ataletsel ölçüm birimi (IMU) 3 eksenli bir jiroskop ve 3 eksenli bir ivmeölçer içerir. Çoğunda 3 eksenli bir manyetometre de bulunur; bunlara 9 eksenli ya da 9-DOF IMU denir. Bazıları barometre de ekler.

Çıkış ham fiziktir: belirli bir örnekleme hızında °/s cinsinden açısal hız ve g (ya da m/s²) cinsinden özgül kuvvet. Ama iyi bir IMU size ham ADC değerlerini göndermez. Bias, ölçek faktörü, eksen kaçıklığı ve sıcaklık için fabrika kalibrasyonu uygular, genellikle de alçak geçiren filtreleri ayarlamanıza izin verir. Örneğin R-L modelimiz iki sensörü de içeride 2 kHz’te örnekler, kalibre edilmiş veriyi 1 kHz’e kadar çıkarır.

IMU’nun size **söylemediği** şey, hangi yönün yukarı olduğu ve nerede olduğunuzdur. Açıları kendiniz bulmak için jiroskopu entegre ederseniz, jiroskoptaki her bias zamanla doğrusal büyüyen bir açı hatasına dönüşür. 3 °/h bias kararlılığı bir MEMS jiroskop için çok iyi bir değerdir; yine de düzeltilmezse saatte birkaç derece kayar.

Kendi füzyon filtreniz zaten varsa (uçuş kontrolcüsü, SLAM yazılımı, kendi EKF’niz) ve onu beslemek için temiz, zaman damgalı, yüksek hızlı veriye ihtiyacınız varsa düz bir IMU doğru seçimdir.

## VRU: Roll ve pitch var, heading yok

Dikey referans birimi (VRU), IMU ile AHRS arasında durur. Jiroskop ve ivmeölçeri birleştirerek roll ve pitch kestirir; jiroskobun kaymasını durduran uzun vadeli referans yerçekimidir.

Yerçekimi dikey eksen etrafındaki dönüş hakkında bir şey söylemez, bu yüzden VRU mutlak heading veremez. İyi tarafı, manyetometreye hiç ihtiyaç duymamasıdır; motor ve çelikle dolu platformlarda bu büyük avantajdır. Kamera gimbalları, anten stabilizasyonu ve gemilerde dalga hareketi ölçümü tipik VRU işleridir.

Dikkat edilmesi gereken nokta doğrusal ivmedir. Sert fren yapan bir araç, ivmeölçer açısından bir eğilmeye çok benzer. İyi bir VRU filtresi bu anları fark eder ve geçene kadar jiroskopa yaslanır. Platformunuz uzun süre kesintisiz ivmeleniyorsa (uzun bir virajdaki yarış aracı gibi) bunu hesaba katın.

## AHRS: Tam yönelim

Yönelim ve heading referans sistemi (AHRS), manyetometreyi ve bir füzyon filtresini (genellikle bir tür Kalman filtresi) ekleyerek roll, pitch **ve** heading verir. Çıkış Euler açıları, kuaterniyon ya da rotasyon matrisi olarak gelir.

Örneğin P28-EH’in datasheet değerleri 0,4° statik ve 0,6° dinamik pitch/roll, 1° manyetik heading; 1 kHz’e kadar. Bunlar iyi kalibre edilmiş bir MEMS AHRS için tipik rakamlar. Üçünün içinde en zayıf halka neredeyse her zaman heading’dir, çünkü sensörün etrafındaki manyetik alana bağlıdır ve o alan test masasındaki kadar temiz olmaz.

AHRS heading’inin ürününüzde işe yarayıp yaramayacağını üç pratik konu belirler:

1. **Nereye monte ettiğiniz.** Motor mıknatıslarından, güç kablolarından ve çelikten uzak tutun. Birkaç santimetre bile fark eder.
2. **Yerinde kalibrasyon yapıp yapmadığınız.** Hard-iron ve soft-iron kalibrasyonu, sensör nihai montajın içindeyken yapılmalı; masada değil.
3. **Filtrenin bozulmayı reddedip reddedemediği.** İyi bir firmware, alan şüpheli göründüğünde manyetometre desteğini kapatmanıza ya da ağırlığını düşürmenize izin verir.

## INS: Konum ve hız

Ataletsel navigasyon sistemi (INS), ivmeyi bir kez entegre ederek hızı, bir kez daha entegre ederek konumu bulur. Bunu yaparken yönelim çözümünü kullanıp her şeyi bir navigasyon çerçevesine (genellikle kuzey-doğu-aşağı, NED) döndürür.

MEMS tabanlı ataletsel navigasyonun yardıma ihtiyaç duymasının sebebi bu çift entegrasyondur. Sabit bir *b* ivme hatası, ½·b·t² kadar konum hatası üretir. Yatay eksenlere yerçekimi sızdıran küçük bir eğim hatasını da hesaba katınca 1 mg’lık artık hataya ulaşmak çok kolaydır:

| Destek olmadan geçen süre | 1 mg’dan gelen konum hatası |
| --- | --- |
| 10 s | ≈ 0,5 m |
| 30 s | ≈ 4,4 m |
| 60 s | ≈ 17,7 m |
| 120 s | ≈ 71 m |

Bu yüzden MEMS tabanlı INS’lerin neredeyse tamamı aslında **GNSS/INS**’tir. GNSS alıcısı mutlak konum ve hız sağlar; ataletsel taraf fix’ler arasındaki boşluğu doldurur, çıkışı yumuşatır ve kısa kesintilerde çözümü sürdürür. İki sensör birbirinin zayıf yanını kapatır: GNSS uzun vadede doğrudur ama yavaş ve gürültülüdür; ataletsel ölçüm hızlı ve pürüzsüzdür ama kayar.

Hız farkı da ciddi. Tipik bir GNSS alıcısı saniyede 5 ila 10 konum verir. Type-G ise entegre navigasyon çözümünü 250 Hz’e kadar, yönelim ve IMU verisini 500 Hz’e kadar verir. Hızlı bir multikopter ya da güdümlü bir platformda bu fark doğrudan kontrol kalitesine yansır.

GNSS/INS kurulumlarında en sık atlanan detay **lever arm**, yani GNSS anteni ile ataletsel sensör arasındaki mesafedir. Anten sensörün 28 cm gerisindeyse ve bunu filtreye söylemezseniz, her dönüşte filtrenin bir şekilde açıklamak zorunda kaldığı bir hız uyuşmazlığı oluşur. Filtre bunu çoğunlukla heading’i bozarak açıklar. Type-G’de bu tek bir komuttur (bu örnek için `$SETLEVERARM,-280,0,0`) ve ilk gün yapılmaya değer.

## Yan yana karşılaştırma

| | IMU | VRU | AHRS | INS / GNSS-INS |
| --- | --- | --- | --- | --- |
| Ana çıkışlar | Açısal hız, ivme (+ manyetik alan) | Roll, pitch | Roll, pitch, heading | Yönelim, hız, konum |
| Manyetometre gerekir mi? | Hayır | Hayır | Evet, heading için | İsteğe bağlı (hareket hâlinde GNSS heading) |
| GNSS gerekir mi? | Hayır | Hayır | Hayır | Evet, uzun vadeli doğruluk için |
| Ne kayar? | Kendiniz entegre ettiğiniz her şey | Roll/pitch’te uzun vadede bir şey kaymaz | Bozuk alanda heading | GNSS kesintisinde konum |
| Tipik kullanım | Özel füzyon, uçuş kontrolcüsü, SLAM | Gimbal, stabilizasyon, deniz hareketi | Robot, el cihazı, AGV | İHA navigasyonu, güdüm, araçlar |

## Peki hangisini seçmeli?

Birkaç soru genellikle kararı hızla netleştirir:

- **Kendi filtrenizi zaten çalıştırıyor musunuz?** O zaman bütçenizin yettiği en iyi IMU’yu alın, emeğinizi zamanlama ve kalibrasyona harcayın. Çıkışını kullanmayacağınız bir AHRS’e para vermek pek mantıklı değil.
- **Sadece aşağının nerede olduğunu mu bilmeniz gerekiyor?** VRU ya da manyetometresi kapatılmış bir AHRS. Böylece bir dizi heading sorunundan baştan kurtulursunuz.
- **Heading lazım ve çoğunlukla sabit ya da yavaş mısınız?** AHRS; ama mekanik yerleşimi manyetometreye göre planlayın.
- **Konum ya da hareket eden bir araçta heading mi lazım?** GNSS/INS. Çıkış hızına, kesintileri nasıl yönettiğine ve hangi protokolü konuştuğuna bakın. Otopilotlarda yerleşik MAVLink desteği entegrasyonda ciddi zaman kazandırır.
- **Platform yüksek açısal hızlar ya da darbeler görecek mi?** Ölçüm aralıklarını kontrol edin. ±2000 °/s’lik bir jiroskop, küçük yarış drone’larının sert takla manevralarında ve dönen her şeyde doyuma ulaşabilir. EH versiyonlarımızın ±4000 °/s ve ±50 g’ye çıkmasının sebebi bu.

Boyut ve güç, beklenenden daha belirleyicidir. 50 mW’ta çalışan 10 × 10 mm’lik bir SMD parça (P20) ile 250 mW’ta çalışan 17 g’lık alüminyum bir GNSS/INS kutusu (Type-G) benzer sensör kalitesine sahip olabilir ama bambaşka ürünlerin içine girer.

Hâlâ emin değilseniz platformunuzu, gördüğü hareketi ve çıkışın neyi besleyeceğini kısaca yazıp bize gönderin. Hangi sınıfın uygun olduğunu, daha ucuz seçenek olsa bile açıkça söyleriz.
