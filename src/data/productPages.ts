// Content of the individual product pages rendered by ProductDetail.astro.
// P20: P20 PS values. P28: catalogue values only (PS on request). P28-EH: EN_PS REV1.1, EN_DS REV1.1, EN_FI REV1.2, EN_DKUG REV1.2.
// R-EH: published Type-R platform values. The exact -EH sensor figures are still to be confirmed by OPUS (see footnote).
import type { ComponentProps } from 'astro/types';
import type ProductDetail from '../components/ProductDetail.astro';
import type { Lang } from '../i18n';
import p20 from '../assets/products/p20-module.png';
import p28 from '../assets/products/p28-module.png';
import p20Kit from '../assets/products/p20-devkit.png';
import p28Kit from '../assets/products/p28-devkit.png';
import p28ehKit from '../assets/products/p28eh-devkit.png';
import rBlue from '../assets/products/r-blue.png';
import blockP20 from '../assets/misc/block-p20.png';
import blockEh from '../assets/misc/block-p28-eh.png';
import blockR from '../assets/misc/block-r.png';

type Page = ComponentProps<typeof ProductDetail>;
export type ProductPageId = 'p20' | 'p28' | 'p28-eh' | 'r-eh';

const W = {
  en: {
    sensors: 'Sensor specifications', head: ['Specification', 'Accelerometer', 'Gyroscope', 'Magnetometer'],
    range: 'Range', nonlin: 'Non-linearity', bias: 'Bias stability', walk: 'Random walk', noise: 'Noise density', bw: 'Bandwidth', sr: 'Sampling rate', or: 'Output rate',
    perf: 'Performance', elec: 'Electrical', mech: 'Mechanical', rp: 'Roll / pitch', rpS: 'Pitch / roll (static)', rpD: 'Pitch / roll (dynamic)', hdg: 'Magnetic heading', meas: 'Measurement output', att: 'Attitude output',
    power: 'Power', iface: 'Interfaces', defaults: 'Defaults', size: 'Size', weight: 'Weight', mount: 'Mounting', cad: 'CAD data', avail: 'Available', temp: 'Operating temperature', ext: 'External sensor port', schem: 'Reference schematic', vin: 'Voltage input', material: 'Material', alu: 'Anodized aluminium', conn: 'Connector', alt: 'Altimeter range', altAcc: 'Altimeter rel. accuracy',
    to: (x: string) => `Up to ${x}`, typ: (x: string) => `${x} typ.`, or2: 'or', socket: (x: string) => `SMD or ${x} socket`,
    kRp: 'Roll / pitch accuracy', kHdg: 'Magnetic heading accuracy', kOdr: 'Measurement / attitude ODR', kPow: 'Typical power consumption', kAcc: 'Accelerometer range', kGyr: 'Gyroscope range', kSize: 'Footprint',
    gen: 'Documentation', sw: 'Software & CAD', ps: 'Product Specification (PS)', fi: 'Firmware Interface (FI)', ds: 'Datasheet (DS)', dk: "Developer's Kit User Manual", um: 'User Manual', step: '3D STEP files', sch: 'Reference schematics', lib: 'Library', soft: 'Software', altium: 'package library (Altium Designer)',
    alum: 'SMD module',
  },
  tr: {
    sensors: 'Sensör özellikleri', head: ['Özellik', 'İvmeölçer', 'Jiroskop', 'Manyetometre'],
    range: 'Ölçüm aralığı', nonlin: 'Doğrusal olmama', bias: 'Bias kararlılığı', walk: 'Rastgele yürüyüş', noise: 'Gürültü yoğunluğu', bw: 'Bant genişliği', sr: 'Örnekleme hızı', or: 'Çıkış hızı',
    perf: 'Performans', elec: 'Elektriksel', mech: 'Mekanik', rp: 'Roll / pitch', rpS: 'Pitch / roll (statik)', rpD: 'Pitch / roll (dinamik)', hdg: 'Manyetik heading', meas: 'Ölçüm çıkışı', att: 'Yönelim çıkışı',
    power: 'Güç', iface: 'Arayüzler', defaults: 'Varsayılanlar', size: 'Boyut', weight: 'Ağırlık', mount: 'Montaj', cad: 'CAD verisi', avail: 'Mevcut', temp: 'Çalışma sıcaklığı', ext: 'Harici sensör portu', schem: 'Referans şema', vin: 'Giriş gerilimi', material: 'Malzeme', alu: 'Eloksallı alüminyum', conn: 'Konnektör', alt: 'Altimetre aralığı', altAcc: 'Altimetre bağıl doğruluk',
    to: (x: string) => `${x}’e kadar`, typ: (x: string) => `tipik ${x}`, or2: 'veya', socket: (x: string) => `SMD veya ${x} soket`,
    kRp: 'Roll / pitch doğruluğu', kHdg: 'Manyetik heading doğruluğu', kOdr: 'Ölçüm / yönelim ODR', kPow: 'Tipik güç tüketimi', kAcc: 'İvmeölçer aralığı', kGyr: 'Jiroskop aralığı', kSize: 'Ayak izi',
    gen: 'Dokümantasyon', sw: 'Yazılım & CAD', ps: 'Ürün Spesifikasyonu (PS)', fi: 'Firmware Arayüzü (FI)', ds: 'Datasheet (DS)', dk: 'Geliştirme Kiti Kullanım Kılavuzu', um: 'Kullanım Kılavuzu', step: '3B STEP dosyaları', sch: 'Referans şemalar', lib: 'Kütüphane', soft: 'Yazılım', altium: 'paket kütüphanesi (Altium Designer)',
    alum: 'SMD modülü',
  },
  de: {
    sensors: 'Sensordaten', head: ['Merkmal', 'Beschleunigungssensor', 'Gyroskop', 'Magnetometer'],
    range: 'Messbereich', nonlin: 'Nichtlinearität', bias: 'Bias-Stabilität', walk: 'Random Walk', noise: 'Rauschdichte', bw: 'Bandbreite', sr: 'Abtastrate', or: 'Ausgaberate',
    perf: 'Leistung', elec: 'Elektrisch', mech: 'Mechanisch', rp: 'Roll / Pitch', rpS: 'Pitch / Roll (statisch)', rpD: 'Pitch / Roll (dynamisch)', hdg: 'Magnetisches Heading', meas: 'Messausgabe', att: 'Lageausgabe',
    power: 'Leistungsaufnahme', iface: 'Schnittstellen', defaults: 'Standardwerte', size: 'Größe', weight: 'Gewicht', mount: 'Montage', cad: 'CAD-Daten', avail: 'Verfügbar', temp: 'Betriebstemperatur', ext: 'Externer Sensorport', schem: 'Referenzschaltplan', vin: 'Eingangsspannung', material: 'Material', alu: 'Eloxiertes Aluminium', conn: 'Steckverbinder', alt: 'Höhenmesser-Bereich', altAcc: 'Höhenmesser rel. Genauigkeit',
    to: (x: string) => `Bis zu ${x}`, typ: (x: string) => `typ. ${x}`, or2: 'oder', socket: (x: string) => `SMD oder ${x}-Sockel`,
    kRp: 'Roll- / Pitch-Genauigkeit', kHdg: 'Magnetische Heading-Genauigkeit', kOdr: 'Mess- / Lage-ODR', kPow: 'Typische Leistungsaufnahme', kAcc: 'Beschleunigungsbereich', kGyr: 'Gyroskopbereich', kSize: 'Grundfläche',
    gen: 'Dokumentation', sw: 'Software & CAD', ps: 'Produktdatenblatt (PS)', fi: 'Firmware-Schnittstelle (FI)', ds: 'Datasheet (DS)', dk: 'Benutzerhandbuch Entwicklungskit', um: 'Benutzerhandbuch', step: '3D-STEP-Dateien', sch: 'Referenzschaltpläne', lib: 'Bibliothek', soft: 'Software', altium: 'Bauteilbibliothek (Altium Designer)',
    alum: 'SMD-Modul',
  },
};

const C = {
  en: {
    p20: {
      title: 'OPUS-Inertial-P20 SMD IMU / AHRS', desc: 'OPUS-Inertial-P20: 10 × 10 mm SMD IMU / AHRS with 0.5° roll / pitch, 1° heading, up to 800 Hz output and 50 mW typical consumption. UART, SPI, I²C.',
      h1: 'The tiniest<br /><em>IMU / AHRS.</em>', lead: 'A 10 × 10 mm surface-mount IMU / AHRS that combines a 3D accelerometer, gyroscope and magnetometer with proprietary calibration and EKF engine at about 50 mW.',
      ovH: 'Full attitude in 10 × 10 mm.', ov: 'OPUS-Inertial-P20 is the smallest member of the Type-P family. It delivers calibrated inertial measurements or 3D attitude over UART, SPI or I²C, and leaves room on the board and in the power budget.',
      key: ['Roll / Pitch 0.5°, Heading 1°', 'Up to 800 Hz data output (ODR)', 'Compensated inertial measurements', 'Δθ, ΔV vector outputs', 'Easy magnetic calibration', 'I²C / SPI / UART interfaces'], apps: ['Wearable technology', 'Handheld devices', 'Mini / micro drones', 'Battery-powered systems'],
      dkH: 'P20 development kit.', dk: ['USB connection for power and data', 'Socketed module, swap sensors without soldering', 'Works with OPUSDeviceManager'], dkAlt: 'OPUS-Inertial-P20 development kit with two P20 modules', block: 'OPUS-Inertial-P20 block diagram: sensors, calibration, OPUS proprietary EKF engine and flexible host interface',
      ord: 'Product series OP020-007: Inertial sensing family, Type-P models.', codes: ['P20 size SMD IMU', 'P20 size SMD AHRS / IMU', 'P20 development kit'],
      faqs: [
        { q: 'What is the OPUS-Inertial-P20?', a: 'The OPUS-Inertial-P20 is a 10 × 10 mm surface-mount IMU / AHRS that combines a 3D accelerometer, gyroscope and magnetometer with OPUS calibration, filtering and a proprietary EKF. It delivers 0.5° roll / pitch and 1° heading at up to 800 Hz while consuming about 50 mW.' },
        { q: 'Which interfaces does the P20 support?', a: 'UART, SPI and I²C. Defaults are UART 921600 baud, SPI 10 MHz and I²C 400 kHz, with SYNCIN and reset inputs.' },
        { q: 'How is the P20 mounted?', a: 'Solder it directly to your PCB as an SMD part, or use a PLCC socket during evaluation.' },
      ],
    },
    p28: {
      title: 'OPUS-Inertial-P28 SMD IMU / AHRS', desc: 'OPUS-Inertial-P28: 12 × 12 mm SMD IMU / AHRS with up to 1 kHz compensated measurement and attitude output, 80 mW typical. UART, SPI, I²C.',
      h1: 'Small footprint,<br /><em>1 kHz output.</em>', lead: 'A 12 × 12 mm surface-mount IMU / AHRS that outputs compensated measurement and attitude data at up to 1 kHz with a typical consumption of 80 mW.',
      ovH: 'Speed without the bulk.', ov: 'OPUS-Inertial-P28 brings 1 kHz measurement and attitude output to a PLCC-28 footprint. It shares that footprint with the P28-EH, the extended-range model of the family.',
      key: ['Roll / Pitch 0.5°, Heading 1°', 'Up to 1 kHz data output (ODR)', 'Compensated inertial measurements', 'Δθ, ΔV vector outputs', 'Easy magnetic calibration', 'I²C / SPI / UART interfaces'], apps: ['Indoor / outdoor navigation', 'Mini / micro drones', 'UAVs / UGVs', 'Battery-powered systems'],
      dkH: 'P28 development kit.', dk: ['USB-C connection for power and data', 'Socketed module, swap sensors without soldering', 'Works with OPUSDeviceManager'], dkAlt: 'OPUS-Inertial-P28 development kit',
      foot: 'Catalogue values. The full P28 product specification is available on request from our technical team.',
      ord: 'Product series OP020-007: Inertial sensing family, Type-P models.', codes: ['P28 size SMD IMU', 'P28 size SMD AHRS / IMU', 'P28 development kit'],
      faqs: [
        { q: 'What is the difference between P28 and P28-EH?', a: 'Both models share the approximately 12 × 12 mm PLCC-28 footprint. The P28-EH extends the measurement ranges to ±50 g and ±4000 °/s, while offering improved bias stability and enhanced IMU and AHRS performance.' },
        { q: 'Which interfaces does the P28 support?', a: 'UART, SPI and I²C.' },
        { q: 'Is a development kit available?', a: 'Yes. The P28 development kit has a USB-C connection and a socketed module, so you can evaluate the sensor before designing it into your PCB.' },
      ],
    },
    eh: {
      title: 'OPUS-Inertial-P28-EH SMD IMU / AHRS / INS', desc: 'OPUS-Inertial-P28-EH: 12 × 12 mm SMD IMU / AHRS with ±50 g, ±4000 °/s, 16 µg bias stability, 0.4° roll / pitch and up to 1 kHz output at 80 mW.',
      h1: 'Extended range,<br /><em>high performance.</em>', lead: 'Low noise / bias and extended range (±4000 °/s, ±50 g) for demanding environments, in the same 12 × 12 mm footprint as the P28.', note: '* INS (P28-EH-N) is under development.',
      ovH: 'Built for demanding motion.', ov: 'P28-EH models widen the acceleration and rotation ranges and tighten bias stability and noise, for applications with high accuracy requirements and strong linear or angular motion. The -N model adds INS filtering with external GNSS input.',
      key: ['Roll / Pitch 0.4° static, 0.6° dynamic', 'Up to 1 kHz data output (ODR)', '16 µg / 3 °/h bias stability', 'Δθ, ΔV vector outputs', 'External barometer support (BMP390)', 'I²C / SPI / UART interfaces', 'INS filtering (-N model)*'], apps: ['Indoor / outdoor navigation', 'Mini / micro drones', 'UAVs / UGVs', 'Wearable technology', 'High linear and angular rate systems'],
      fwLead: 'Settings are made with readable ASCII commands. Data can be read over UART, I²C or SPI.',
      fw: ['UART default 921600 baud, 8N1. ODR is set as ≈ 1024 / n Hz, from 1 Hz to 1 kHz.', 'I²C up to 1 MHz. Four addresses (0x10–0x13) selected with the ADD pins; external 4.7 kΩ pull-ups required.', 'IFSEL pins choose the host interface at power-up. I²C is the default.', 'Auxiliary SPI port reads an external BMP390 barometer (<code>$SETAUX,BMP390</code>) and adds an AUX packet to the stream.', 'Register map for I²C / SPI: orientation from 0x18, IMU data from 0x24, filter settings at 0xE0–0xE7.'],
      dkH: 'P28-EH development kit.', dk: ['45 × 45 mm board with USB-C', 'SW1 sets the VDD_D logic level (1.8 V / 3.3 V)', 'SW2 selects power source and UART path', 'SW3 sets IFSEL (UART / SPI / I²C)', 'Header access to UART, SPI, I²C and the auxiliary sensor port', '1 m USB-C cable included'], block: 'OPUS-Inertial-P28-EH block diagram: sensors, calibration, sensor fusion engine, INS filter engine and host interfaces',
      ord: 'Product series OP020-007: Inertial sensing family, Type-P models.', codes: ['SMD IMU, extended range, high performance', 'IMU development kit', 'SMD AHRS, extended range, high performance', 'AHRS development kit', 'SMD INS (GNSS-aided, in development)', 'INS development kit (in development)'],
      faqs: [
        { q: 'Can the P28-EH be used as an INS?', a: 'The P28-EH-N variant features INS filtering with position outputs at rates up to 250 Hz using external GNSS position data received via NMEA 0183. This variant is currently under development. Contact our team for availability.' },
        { q: 'Can I connect an external sensor?', a: 'The P28-EH supports an external barometer via its auxiliary SPI port, allowing barometer measurements to be synchronized with IMU/AHRS outputs. Currently, only the BMP390 is supported, with automatic temperature compensation handled by the module.' },
        { q: 'Does the P28-EH use the same footprint as the P28?', a: 'Both models share the approximately 12 × 12 mm PLCC-28 footprint. Check supply levels against the product specification before replacing one with the other.' },
      ],
    },
    reh: {
      title: 'OPUS-Inertial-R-EH Rugged IMU / AHRS', desc: 'OPUS-Inertial-R-EH: high-performance rugged IMU / AHRS with magnetometer and barometer in a 30 × 30 × 10 mm anodized-aluminium enclosure. Up to 1 kHz output, 220 mW.',
      eyebrow: 'Type-R · OPUS-Inertial-R-EH', h1: 'High-performance<br /><em>rugged IMU / AHRS.</em>', lead: 'High performance IMU / AHRS with magnetometer and barometer in a 30 × 30 mm anodized-aluminium enclosure. The -EH grade adds lower noise / bias, extended range and high-rate multi-output.', alt: 'OPUS-Inertial-R-EH rugged IMU / AHRS in blue anodized aluminium',
      ovH: 'Full attitude, rugged body.', ov: 'R-EH measures acceleration, angular rate, magnetic field and pressure in one enclosure, and outputs calibrated measurements or full 3D attitude at up to 1 kHz. It is the model to choose when heading and altitude matter as much as roll and pitch.',
      key: ['Roll / Pitch 0.5°, Heading 1°', 'Up to 1 kHz measurement and attitude', 'On-board magnetometer and barometer', 'High-rate multi-output', 'USB / UART (RS232, CAN on request)', '30 × 30 × 10 mm'], apps: ['UAVs / UGVs', 'Robotics', 'Gimbal / pan-tilt stabilization', 'Guidance systems', 'Navigation'],
      foot: 'Values published for the Type-R platform. Contact our technical team for the R-EH product specification with the final -EH range, noise and bias figures. CAN and RS232 upon request.',
      fwLead: 'Every command starts with <code>$</code> and ends with <code>[CR][LF]</code>. USB and UART run at 921600 baud, 8N1. Most commands follow a simple <code>$SET</code> / <code>$GET</code> structure.', block: 'OPUS-Inertial-R and R-EH block diagram with barometer, EKF engine and flexible host interface',
      ord: 'Product series OP020-016-11: Inertial sensing family, Type-R models.',
      faqs: [
        { q: 'What is the difference between R-EH and R-L?', a: 'R-EH is a full IMU / AHRS with a magnetometer and a barometer, so it outputs referenced heading and pressure altitude. R-L is a cost-optimized IMU / VRU that outputs roll, pitch and unreferenced yaw.' },
        { q: 'Which interfaces does the R-EH support?', a: 'USB and UART are standard. RS232 and CAN are available upon request.' },
        { q: 'Which supply voltage does it need?', a: 'The input range is 4.5 V to 15 V with a typical power consumption of 220 mW.' },
      ],
    },
  },
  tr: {
    p20: {
      title: 'OPUS-Inertial-P20 SMD IMU / AHRS', desc: 'OPUS-Inertial-P20: 0,5° roll / pitch, 1° heading, 800 Hz’e kadar çıkış ve tipik 50 mW tüketimli 10 × 10 mm SMD IMU / AHRS. UART, SPI, I²C.',
      h1: 'Ailenin en küçük<br /><em>IMU / AHRS’i.</em>', lead: '3B ivmeölçer, jiroskop ve manyetometreyi özgün kalibrasyon ve EKF motoruyla yaklaşık 50 mW’ta birleştiren 10 × 10 mm yüzey montaj IMU / AHRS.',
      ovH: '10 × 10 mm’de tam yönelim.', ov: 'OPUS-Inertial-P20, Type-P ailesinin en küçük üyesidir. Kalibre edilmiş ataletsel ölçümleri veya 3B yönelimi UART, SPI ya da I²C üzerinden verir; hem kartta hem güç bütçesinde yer bırakır.',
      key: ['Roll / Pitch 0,5°, Heading 1°', '800 Hz’e kadar veri çıkışı (ODR)', 'Kompanze ataletsel ölçümler', 'Δθ, ΔV vektör çıkışları', 'Kolay manyetik kalibrasyon', 'I²C / SPI / UART arayüzleri'], apps: ['Giyilebilir teknoloji', 'El tipi cihazlar', 'Mini / mikro dronlar', 'Bataryalı sistemler'],
      dkH: 'P20 geliştirme kiti.', dk: ['Güç ve veri için USB bağlantısı', 'Soketli modül, lehimsiz sensör değişimi', 'OPUSDeviceManager ile çalışır'], dkAlt: 'İki P20 modülüyle OPUS-Inertial-P20 geliştirme kiti', block: 'OPUS-Inertial-P20 blok diyagramı: sensörler, kalibrasyon, OPUS EKF motoru ve esnek host arayüzü',
      ord: 'Ürün serisi OP020-007: Ataletsel algılama ailesi, Type-P modelleri.', codes: ['P20 boyutunda SMD IMU', 'P20 boyutunda SMD AHRS / IMU', 'P20 geliştirme kiti'],
      faqs: [
        { q: 'OPUS-Inertial-P20 nedir?', a: 'OPUS-Inertial-P20; 3B ivmeölçer, jiroskop ve manyetometreyi OPUS kalibrasyonu, filtrelemesi ve özgün EKF ile birleştiren 10 × 10 mm yüzey montaj IMU / AHRS’tir. Yaklaşık 50 mW tüketimle 800 Hz’e kadar 0,5° roll / pitch ve 1° heading sunar.' },
        { q: 'P20 hangi arayüzleri destekler?', a: 'UART, SPI ve I²C. Varsayılanlar UART 921600 baud, SPI 10 MHz ve I²C 400 kHz’dir; SYNCIN ve reset girişleri bulunur.' },
        { q: 'P20 nasıl monte edilir?', a: 'SMD parça olarak doğrudan kartınıza lehimleyebilir veya değerlendirme sırasında PLCC soket kullanabilirsiniz.' },
      ],
    },
    p28: {
      title: 'OPUS-Inertial-P28 SMD IMU / AHRS', desc: 'OPUS-Inertial-P28: 1 kHz’e kadar kompanze ölçüm ve yönelim çıkışlı, tipik 80 mW tüketimli 12 × 12 mm SMD IMU / AHRS. UART, SPI, I²C.',
      h1: 'Küçük ayak izi,<br /><em>1 kHz çıkış.</em>', lead: 'Kompanze ölçüm ve yönelim verisini 1 kHz’e kadar veren, tipik 80 mW tüketimli 12 × 12 mm yüzey montaj IMU / AHRS.',
      ovH: 'Yer kaplamayan hız.', ov: 'OPUS-Inertial-P28, 1 kHz ölçüm ve yönelim çıkışını PLCC-28 ayak izine taşır. Aynı ayak izini ailenin geniş aralıklı modeli P28-EH ile paylaşır.',
      key: ['Roll / Pitch 0,5°, Heading 1°', '1 kHz’e kadar veri çıkışı (ODR)', 'Kompanze ataletsel ölçümler', 'Δθ, ΔV vektör çıkışları', 'Kolay manyetik kalibrasyon', 'I²C / SPI / UART arayüzleri'], apps: ['İç / dış mekân navigasyonu', 'Mini / mikro dronlar', 'İHA / İKA', 'Bataryalı sistemler'],
      dkH: 'P28 geliştirme kiti.', dk: ['Güç ve veri için USB-C bağlantısı', 'Soketli modül, lehimsiz sensör değişimi', 'OPUSDeviceManager ile çalışır'], dkAlt: 'OPUS-Inertial-P28 geliştirme kiti',
      foot: 'Katalog değerleridir. P28 ürün spesifikasyonunun tamamını teknik ekibimizden talep edebilirsiniz.',
      ord: 'Ürün serisi OP020-007: Ataletsel algılama ailesi, Type-P modelleri.', codes: ['P28 boyutunda SMD IMU', 'P28 boyutunda SMD AHRS / IMU', 'P28 geliştirme kiti'],
      faqs: [
        { q: 'P28 ile P28-EH arasındaki fark nedir?', a: 'Her iki model de yaklaşık 12 × 12 mm PLCC-28 ayak izini paylaşır. P28-EH ölçüm aralığını ±50 g ve ±4000 °/s’ye genişletir; daha iyi bias kararlılığı ile gelişmiş IMU ve AHRS performansı sunar.' },
        { q: 'P28 hangi arayüzleri destekler?', a: 'UART, SPI ve I²C.' },
        { q: 'Geliştirme kiti var mı?', a: 'Evet. P28 geliştirme kiti USB-C bağlantısı ve soketli modülle gelir; sensörü kartınıza entegre etmeden önce değerlendirebilirsiniz.' },
      ],
    },
    eh: {
      title: 'OPUS-Inertial-P28-EH SMD IMU / AHRS / INS', desc: 'OPUS-Inertial-P28-EH: ±50 g, ±4000 °/s, 16 µg bias kararlılığı, 0,4° roll / pitch ve 80 mW’ta 1 kHz’e kadar çıkış sunan 12 × 12 mm SMD IMU / AHRS.',
      h1: 'Geniş aralık,<br /><em>yüksek performans.</em>', lead: 'Zorlu ortamlar için düşük gürültü / bias ve genişletilmiş aralık (±4000 °/s, ±50 g); P28 ile aynı 12 × 12 mm ayak izinde.', note: '* INS (P28-EH-N) geliştirme aşamasındadır.',
      ovH: 'Zorlu hareketler için tasarlandı.', ov: 'P28-EH modelleri ivme ve dönüş aralığını genişletir, bias kararlılığını ve gürültüyü iyileştirir. Yüksek doğruluk gerektiren, doğrusal veya açısal hareketin yoğun olduğu uygulamalara uygundur. -N modeli harici GNSS girişiyle INS filtreleme ekler.',
      key: ['Roll / Pitch 0,4° statik, 0,6° dinamik', '1 kHz’e kadar veri çıkışı (ODR)', '16 µg / 3 °/h bias kararlılığı', 'Δθ, ΔV vektör çıkışları', 'Harici barometre desteği (BMP390)', 'I²C / SPI / UART arayüzleri', 'INS filtreleme (-N modeli)*'], apps: ['İç / dış mekân navigasyonu', 'Mini / mikro dronlar', 'İHA / İKA', 'Giyilebilir teknoloji', 'Yüksek doğrusal ve açısal hızlı sistemler'],
      fwLead: 'Ayarlar okunabilir ASCII komutlarıyla yapılır. Veri UART, I²C veya SPI üzerinden okunabilir.',
      fw: ['UART varsayılanı 921600 baud, 8N1. ODR ≈ 1024 / n Hz olarak ayarlanır; 1 Hz ile 1 kHz arası.', 'I²C 1 MHz’e kadar. ADD pinleriyle seçilen dört adres (0x10–0x13); harici 4,7 kΩ pull-up gerekir.', 'IFSEL pinleri açılışta host arayüzünü belirler. Varsayılan I²C’dir.', 'Yardımcı SPI portu harici BMP390 barometreyi okur (<code>$SETAUX,BMP390</code>) ve veri akışına AUX paketi ekler.', 'I²C / SPI register haritası: yönelim 0x18’den, IMU verisi 0x24’ten başlar; filtre ayarları 0xE0–0xE7.'],
      dkH: 'P28-EH geliştirme kiti.', dk: ['USB-C’li 45 × 45 mm kart', 'SW1: VDD_D lojik seviyesi (1,8 V / 3,3 V)', 'SW2: güç kaynağı ve UART yolu seçimi', 'SW3: IFSEL (UART / SPI / I²C)', 'UART, SPI, I²C ve yardımcı sensör portuna header erişimi', '1 m USB-C kablo dahil'], block: 'OPUS-Inertial-P28-EH blok diyagramı: sensörler, kalibrasyon, sensör füzyon motoru, INS filtre motoru ve host arayüzleri',
      ord: 'Ürün serisi OP020-007: Ataletsel algılama ailesi, Type-P modelleri.', codes: ['SMD IMU, genişletilmiş aralık, yüksek performans', 'IMU geliştirme kiti', 'SMD AHRS, genişletilmiş aralık, yüksek performans', 'AHRS geliştirme kiti', 'SMD INS (GNSS destekli, geliştirme aşamasında)', 'INS geliştirme kiti (geliştirme aşamasında)'],
      faqs: [
        { q: 'P28-EH INS olarak kullanılabilir mi?', a: 'P28-EH-N versiyonu, NMEA 0183 üzerinden alınan harici GNSS konum verisiyle INS filtreleme yapar ve 250 Hz’e kadar konum çıkışı verir. Bu versiyon geliştirme aşamasındadır. Temin durumu için ekibimizle iletişime geçin.' },
        { q: 'Harici sensör bağlayabilir miyim?', a: 'P28-EH, yardımcı SPI portu üzerinden harici barometreyi destekler; barometre ölçümleri IMU/AHRS çıkışlarıyla senkronize edilir. Şu an yalnızca BMP390 desteklenir ve sıcaklık kompanzasyonunu modül otomatik yapar.' },
        { q: 'P28-EH, P28 ile aynı ayak izini mi kullanır?', a: 'Her iki model de yaklaşık 12 × 12 mm PLCC-28 ayak izini paylaşır. Birini diğerinin yerine kullanmadan önce besleme seviyelerini ürün spesifikasyonundan kontrol edin.' },
      ],
    },
    reh: {
      title: 'OPUS-Inertial-R-EH Dayanıklı IMU / AHRS', desc: 'OPUS-Inertial-R-EH: 30 × 30 × 10 mm eloksallı alüminyum gövdede manyetometreli ve barometreli, yüksek performanslı dayanıklı IMU / AHRS. 1 kHz’e kadar çıkış, 220 mW.',
      eyebrow: 'Type-R · OPUS-Inertial-R-EH', h1: 'Yüksek performanslı<br /><em>dayanıklı IMU / AHRS.</em>', lead: '30 × 30 mm eloksallı alüminyum gövdede manyetometreli ve barometreli yüksek performanslı IMU / AHRS. -EH sınıfı daha düşük gürültü / bias, genişletilmiş aralık ve yüksek hızlı çoklu çıkış ekler.', alt: 'Mavi eloksallı alüminyum gövdeli OPUS-Inertial-R-EH dayanıklı IMU / AHRS',
      ovH: 'Dayanıklı gövdede tam yönelim.', ov: 'R-EH; ivme, açısal hız, manyetik alan ve basıncı tek gövdede ölçer, kalibre ölçümleri veya tam 3B yönelimi 1 kHz’e kadar verir. Heading ve irtifanın roll ve pitch kadar önemli olduğu sistemler için doğru modeldir.',
      key: ['Roll / Pitch 0,5°, Heading 1°', '1 kHz’e kadar ölçüm ve yönelim', 'Dahili manyetometre ve barometre', 'Yüksek hızlı çoklu çıkış', 'USB / UART (talep üzerine RS232, CAN)', '30 × 30 × 10 mm'], apps: ['İHA / İKA', 'Robotik', 'Gimbal / pan-tilt stabilizasyonu', 'Güdüm sistemleri', 'Navigasyon'],
      foot: 'Type-R platformu için yayımlanan değerlerdir. Nihai -EH aralık, gürültü ve bias değerlerini içeren R-EH ürün spesifikasyonunu teknik ekibimizden isteyebilirsiniz. CAN ve RS232 talep üzerine sunulur.',
      fwLead: 'Her komut <code>$</code> ile başlar ve <code>[CR][LF]</code> ile biter. USB ve UART 921600 baud, 8N1 ile çalışır. Komutların çoğu basit bir <code>$SET</code> / <code>$GET</code> yapısındadır.', block: 'Barometre, EKF motoru ve esnek host arayüzüyle OPUS-Inertial-R ve R-EH blok diyagramı',
      ord: 'Ürün serisi OP020-016-11: Ataletsel algılama ailesi, Type-R modelleri.',
      faqs: [
        { q: 'R-EH ile R-L arasındaki fark nedir?', a: 'R-EH, manyetometreli ve barometreli tam bir IMU / AHRS’tir; bu nedenle referanslı heading ve basınç irtifası verir. R-L ise roll, pitch ve referanssız yaw veren, maliyet odaklı bir IMU / VRU’dur.' },
        { q: 'R-EH hangi arayüzleri destekler?', a: 'USB ve UART standarttır. RS232 ve CAN talep üzerine sunulur.' },
        { q: 'Hangi besleme gerilimi gerekir?', a: 'Giriş aralığı 4,5 V – 15 V, tipik güç tüketimi 220 mW’tır.' },
      ],
    },
  },
  de: {
    p20: {
      title: 'OPUS-Inertial-P20 SMD-IMU / AHRS', desc: 'OPUS-Inertial-P20: 10 × 10 mm SMD-IMU / AHRS mit 0,5° Roll / Pitch, 1° Heading, bis zu 800 Hz Ausgabe und typisch 50 mW. UART, SPI, I²C.',
      h1: 'Die kleinste<br /><em>IMU / AHRS.</em>', lead: 'Eine 10 × 10 mm SMD-IMU / AHRS, die 3D-Beschleunigungssensor, Gyroskop und Magnetometer mit eigener Kalibrierung und EKF-Engine bei rund 50 mW kombiniert.',
      ovH: 'Volle Lage auf 10 × 10 mm.', ov: 'OPUS-Inertial-P20 ist das kleinste Mitglied der Type-P-Familie. Es liefert kalibrierte Inertialmessungen oder 3D-Lage über UART, SPI oder I²C und schont Platinenfläche und Energiebudget.',
      key: ['Roll / Pitch 0,5°, Heading 1°', 'Bis zu 800 Hz Ausgaberate (ODR)', 'Kompensierte Inertialmessungen', 'Δθ-, ΔV-Vektorausgaben', 'Einfache Magnetkalibrierung', 'I²C- / SPI- / UART-Schnittstellen'], apps: ['Wearables', 'Handgeräte', 'Mini- / Mikrodrohnen', 'Batteriebetriebene Systeme'],
      dkH: 'P20-Entwicklungskit.', dk: ['USB-Anschluss für Strom und Daten', 'Gesockeltes Modul, Sensorwechsel ohne Löten', 'Funktioniert mit OPUSDeviceManager'], dkAlt: 'OPUS-Inertial-P20 Entwicklungskit mit zwei P20-Modulen', block: 'Blockdiagramm OPUS-Inertial-P20: Sensoren, Kalibrierung, OPUS-EKF-Engine und flexible Host-Schnittstelle',
      ord: 'Produktserie OP020-007: Inertialsensorik-Familie, Type-P-Modelle.', codes: ['SMD-IMU in P20-Größe', 'SMD-AHRS / IMU in P20-Größe', 'P20-Entwicklungskit'],
      faqs: [
        { q: 'Was ist die OPUS-Inertial-P20?', a: 'Die OPUS-Inertial-P20 ist eine 10 × 10 mm SMD-IMU / AHRS, die 3D-Beschleunigungssensor, Gyroskop und Magnetometer mit OPUS-Kalibrierung, Filterung und eigenem EKF kombiniert. Sie liefert 0,5° Roll / Pitch und 1° Heading mit bis zu 800 Hz bei rund 50 mW.' },
        { q: 'Welche Schnittstellen unterstützt die P20?', a: 'UART, SPI und I²C. Standardwerte: UART 921600 Baud, SPI 10 MHz und I²C 400 kHz, mit SYNCIN- und Reset-Eingang.' },
        { q: 'Wie wird die P20 montiert?', a: 'Direkt als SMD-Bauteil auf Ihrer Platine verlötet oder während der Evaluierung in einem PLCC-Sockel.' },
      ],
    },
    p28: {
      title: 'OPUS-Inertial-P28 SMD-IMU / AHRS', desc: 'OPUS-Inertial-P28: 12 × 12 mm SMD-IMU / AHRS mit bis zu 1 kHz kompensierter Mess- und Lageausgabe, typisch 80 mW. UART, SPI, I²C.',
      h1: 'Kleine Grundfläche,<br /><em>1 kHz Ausgabe.</em>', lead: 'Eine 12 × 12 mm SMD-IMU / AHRS, die kompensierte Mess- und Lagedaten mit bis zu 1 kHz bei typisch 80 mW ausgibt.',
      ovH: 'Tempo ohne Platzbedarf.', ov: 'OPUS-Inertial-P28 bringt 1 kHz Mess- und Lageausgabe auf einen PLCC-28-Footprint. Diesen teilt sie sich mit der P28-EH, dem Modell mit erweitertem Messbereich.',
      key: ['Roll / Pitch 0,5°, Heading 1°', 'Bis zu 1 kHz Ausgaberate (ODR)', 'Kompensierte Inertialmessungen', 'Δθ-, ΔV-Vektorausgaben', 'Einfache Magnetkalibrierung', 'I²C- / SPI- / UART-Schnittstellen'], apps: ['Indoor- / Outdoor-Navigation', 'Mini- / Mikrodrohnen', 'UAVs / UGVs', 'Batteriebetriebene Systeme'],
      dkH: 'P28-Entwicklungskit.', dk: ['USB-C-Anschluss für Strom und Daten', 'Gesockeltes Modul, Sensorwechsel ohne Löten', 'Funktioniert mit OPUSDeviceManager'], dkAlt: 'OPUS-Inertial-P28 Entwicklungskit',
      foot: 'Katalogwerte. Das vollständige P28-Produktdatenblatt erhalten Sie auf Anfrage von unserem Technik-Team.',
      ord: 'Produktserie OP020-007: Inertialsensorik-Familie, Type-P-Modelle.', codes: ['SMD-IMU in P28-Größe', 'SMD-AHRS / IMU in P28-Größe', 'P28-Entwicklungskit'],
      faqs: [
        { q: 'Worin unterscheiden sich P28 und P28-EH?', a: 'Beide Modelle nutzen den etwa 12 × 12 mm großen PLCC-28-Footprint. Die P28-EH erweitert die Messbereiche auf ±50 g und ±4000 °/s und bietet eine bessere Bias-Stabilität sowie höhere IMU- und AHRS-Performance.' },
        { q: 'Welche Schnittstellen unterstützt die P28?', a: 'UART, SPI und I²C.' },
        { q: 'Gibt es ein Entwicklungskit?', a: 'Ja. Das P28-Entwicklungskit hat einen USB-C-Anschluss und ein gesockeltes Modul, damit Sie den Sensor vor dem Platinendesign evaluieren können.' },
      ],
    },
    eh: {
      title: 'OPUS-Inertial-P28-EH SMD-IMU / AHRS / INS', desc: 'OPUS-Inertial-P28-EH: 12 × 12 mm SMD-IMU / AHRS mit ±50 g, ±4000 °/s, 16 µg Bias-Stabilität, 0,4° Roll / Pitch und bis zu 1 kHz Ausgabe bei 80 mW.',
      h1: 'Erweiterter Bereich,<br /><em>hohe Performance.</em>', lead: 'Geringes Rauschen / Bias und erweiterter Messbereich (±4000 °/s, ±50 g) für anspruchsvolle Umgebungen, auf derselben 12 × 12 mm Grundfläche wie die P28.', note: '* INS (P28-EH-N) ist in Entwicklung.',
      ovH: 'Für anspruchsvolle Bewegungen gebaut.', ov: 'P28-EH-Modelle erweitern Beschleunigungs- und Drehratenbereich und verbessern Bias-Stabilität und Rauschen – für Anwendungen mit hohen Genauigkeitsanforderungen und starken Linear- oder Drehbewegungen. Das -N-Modell ergänzt INS-Filterung mit externem GNSS-Eingang.',
      key: ['Roll / Pitch 0,4° statisch, 0,6° dynamisch', 'Bis zu 1 kHz Ausgaberate (ODR)', '16 µg / 3 °/h Bias-Stabilität', 'Δθ-, ΔV-Vektorausgaben', 'Unterstützung für externes Barometer (BMP390)', 'I²C- / SPI- / UART-Schnittstellen', 'INS-Filterung (-N-Modell)*'], apps: ['Indoor- / Outdoor-Navigation', 'Mini- / Mikrodrohnen', 'UAVs / UGVs', 'Wearables', 'Systeme mit hohen Linear- und Drehraten'],
      fwLead: 'Konfiguriert wird mit lesbaren ASCII-Befehlen. Daten lassen sich über UART, I²C oder SPI auslesen.',
      fw: ['UART standardmäßig 921600 Baud, 8N1. Die ODR wird als ≈ 1024 / n Hz eingestellt, von 1 Hz bis 1 kHz.', 'I²C bis 1 MHz. Vier Adressen (0x10–0x13) über die ADD-Pins; externe 4,7-kΩ-Pull-ups erforderlich.', 'Die IFSEL-Pins wählen die Host-Schnittstelle beim Einschalten. Standard ist I²C.', 'Der Hilfs-SPI-Port liest ein externes BMP390-Barometer (<code>$SETAUX,BMP390</code>) und ergänzt den Datenstrom um ein AUX-Paket.', 'Registerkarte für I²C / SPI: Lage ab 0x18, IMU-Daten ab 0x24, Filtereinstellungen bei 0xE0–0xE7.'],
      dkH: 'P28-EH-Entwicklungskit.', dk: ['45 × 45 mm Platine mit USB-C', 'SW1 setzt den VDD_D-Logikpegel (1,8 V / 3,3 V)', 'SW2 wählt Stromquelle und UART-Pfad', 'SW3 setzt IFSEL (UART / SPI / I²C)', 'Stiftleisten für UART, SPI, I²C und den Hilfssensor-Port', '1 m USB-C-Kabel im Lieferumfang'], block: 'Blockdiagramm OPUS-Inertial-P28-EH: Sensoren, Kalibrierung, Sensorfusions-Engine, INS-Filter-Engine und Host-Schnittstellen',
      ord: 'Produktserie OP020-007: Inertialsensorik-Familie, Type-P-Modelle.', codes: ['SMD-IMU, erweiterter Bereich, hohe Performance', 'IMU-Entwicklungskit', 'SMD-AHRS, erweiterter Bereich, hohe Performance', 'AHRS-Entwicklungskit', 'SMD-INS (GNSS-gestützt, in Entwicklung)', 'INS-Entwicklungskit (in Entwicklung)'],
      faqs: [
        { q: 'Kann die P28-EH als INS eingesetzt werden?', a: 'Die Variante P28-EH-N bietet INS-Filterung mit Positionsausgabe bis zu 250 Hz auf Basis externer GNSS-Positionsdaten über NMEA 0183. Diese Variante ist derzeit in Entwicklung. Fragen Sie unser Team nach der Verfügbarkeit.' },
        { q: 'Kann ich einen externen Sensor anschließen?', a: 'Die P28-EH unterstützt über ihren Hilfs-SPI-Port ein externes Barometer, dessen Messwerte mit den IMU/AHRS-Ausgaben synchronisiert werden. Derzeit wird nur das BMP390 unterstützt; die Temperaturkompensation übernimmt das Modul automatisch.' },
        { q: 'Nutzt die P28-EH denselben Footprint wie die P28?', a: 'Beide Modelle nutzen den etwa 12 × 12 mm großen PLCC-28-Footprint. Prüfen Sie vor einem Austausch die Versorgungspegel im Produktdatenblatt.' },
      ],
    },
    reh: {
      title: 'OPUS-Inertial-R-EH Robuste IMU / AHRS', desc: 'OPUS-Inertial-R-EH: robuste High-Performance-IMU / AHRS mit Magnetometer und Barometer im eloxierten Aluminiumgehäuse, 30 × 30 × 10 mm. Bis zu 1 kHz, 220 mW.',
      eyebrow: 'Type-R · OPUS-Inertial-R-EH', h1: 'Robuste High-Performance-<br /><em>IMU / AHRS.</em>', lead: 'High-Performance-IMU / AHRS mit Magnetometer und Barometer in einem eloxierten 30 × 30 mm Aluminiumgehäuse. Die -EH-Klasse ergänzt geringeres Rauschen / Bias, erweiterten Messbereich und Multi-Output mit hoher Rate.', alt: 'Robuste IMU / AHRS OPUS-Inertial-R-EH in blau eloxiertem Aluminium',
      ovH: 'Volle Lage im robusten Gehäuse.', ov: 'R-EH misst Beschleunigung, Drehrate, Magnetfeld und Druck in einem Gehäuse und gibt kalibrierte Messwerte oder die volle 3D-Lage mit bis zu 1 kHz aus. Die richtige Wahl, wenn Heading und Höhe ebenso wichtig sind wie Roll und Pitch.',
      key: ['Roll / Pitch 0,5°, Heading 1°', 'Bis zu 1 kHz Messung und Lage', 'Integriertes Magnetometer und Barometer', 'Multi-Output mit hoher Rate', 'USB / UART (RS232, CAN auf Anfrage)', '30 × 30 × 10 mm'], apps: ['UAVs / UGVs', 'Robotik', 'Gimbal- / Pan-Tilt-Stabilisierung', 'Lenksysteme', 'Navigation'],
      foot: 'Für die Type-R-Plattform veröffentlichte Werte. Das R-EH-Produktdatenblatt mit den endgültigen -EH-Werten für Bereich, Rauschen und Bias erhalten Sie von unserem Technik-Team. CAN und RS232 auf Anfrage.',
      fwLead: 'Jeder Befehl beginnt mit <code>$</code> und endet mit <code>[CR][LF]</code>. USB und UART arbeiten mit 921600 Baud, 8N1. Die meisten Befehle folgen einer einfachen <code>$SET</code> / <code>$GET</code>-Struktur.', block: 'Blockdiagramm OPUS-Inertial-R und R-EH mit Barometer, EKF-Engine und flexibler Host-Schnittstelle',
      ord: 'Produktserie OP020-016-11: Inertialsensorik-Familie, Type-R-Modelle.',
      faqs: [
        { q: 'Worin unterscheiden sich R-EH und R-L?', a: 'R-EH ist eine vollständige IMU / AHRS mit Magnetometer und Barometer und liefert daher referenziertes Heading und Druckhöhe. R-L ist eine kostenoptimierte IMU / VRU für Roll, Pitch und unreferenzierten Yaw.' },
        { q: 'Welche Schnittstellen unterstützt die R-EH?', a: 'USB und UART sind Standard. RS232 und CAN sind auf Anfrage erhältlich.' },
        { q: 'Welche Versorgungsspannung wird benötigt?', a: 'Der Eingangsbereich beträgt 4,5 V bis 15 V bei einer typischen Leistungsaufnahme von 220 mW.' },
      ],
    },
  },
};

export function productPage(id: ProductPageId, lang: Lang): Page {
  const w = W[lang];
  const num = (s: string) => (lang === 'en' ? s : s.replace(/(\d)\.(\d)/g, '$1,$2'));
  const row = (k: string, ...v: string[]) => [k, ...v.map(num)];
  const smdEyebrow = lang === 'de' ? 'Type-P · SMD-IMU / AHRS' : 'Type-P · SMD IMU / AHRS';
  const manager = { title: 'OPUS Device Manager', kind: w.soft };

  if (id === 'p20') {
    const c = C[lang].p20;
    return {
      title: c.title, description: c.desc, og: '/og/og-type-p.jpg', path: '/inertial-sensing/type-p/opus-inertial-p20', name: 'OPUS-Inertial-P20', short: 'P20', family: 'Type-P', sku: 'OPUS-Inertial-P20', schemaText: c.desc,
      properties: [['Size', '10 × 10 × 1.6 mm'], ['Power consumption', '50 mW typ.'], ['Gyroscope range', '±2000 °/s'], ['Accelerometer range', '±16 g'], ['Interfaces', 'UART, SPI, I2C']],
      eyebrow: smdEyebrow, h1: c.h1, lead: c.lead, image: p20, imageAlt: `OPUS-Inertial-P20 10 × 10 mm ${w.alum}`,
      kpis: [['10 × 10', 'mm', w.kSize], [num('0.5'), '°', w.kRp], ['800', 'Hz', w.kOdr], ['50', 'mW', w.kPow]],
      overview: { h: c.ovH, text: c.ov, key: c.key, apps: c.apps }, diagram: { image: blockP20, alt: c.block },
      sensors: { title: w.sensors, head: w.head, rows: [
        row(w.range, '±16 g', '±2000 °/s', '±8 G'), row(w.noise, '140 µg/√Hz', '0.005 °/s/√Hz', '1.5 mG RMS'), row(w.sr, '1000 Hz', '2000 Hz', '100 Hz'),
      ] },
      tables: [
        { title: w.perf, rows: [row(w.rp, '0.5°'), row(w.hdg, '1°'), row(w.meas, w.to('800 Hz')), row(w.att, w.to('800 Hz'))] },
        { title: w.elec, rows: [row('VDDA, VDDIO', `1.8 V ${w.or2} 3.3 V`), row(w.power, w.typ('50 mW')), row(w.iface, 'UART, SPI, I²C'), row(w.defaults, 'UART 921600 · SPI 10 MHz · I²C 400 kHz'), row('GPIO', 'SYNCIN, Reset')] },
        { title: w.mech, rows: [row(w.size, '≈ 10 × 10 × 1.6 mm'), row(w.weight, '≈ 2 g'), row(w.mount, w.socket('PLCC')), row(w.cad, w.avail)] },
      ],
      devkit: { h: c.dkH, code: 'OP020-007-P20-DK', image: p20Kit, alt: c.dkAlt, list: c.dk },
      order: { lead: c.ord, rows: ['OP020-007-P20-I', 'OP020-007-P20-A', 'OP020-007-P20-DK'].map((x, i) => [x, c.codes[i]]) },
      docs: [
        { title: w.gen, docs: [{ title: `P20 — ${w.ps}`, kind: 'PDF' }, { title: `P20 — ${w.fi}`, kind: 'PDF' }, { title: `P20 — ${w.sch}`, kind: 'PDF' }] },
        { title: w.sw, docs: [{ title: `P20 ${w.altium}`, kind: w.lib }, { title: `P20 — ${w.step}`, kind: 'STEP' }, manager] },
      ],
      faqs: c.faqs,
    };
  }
  if (id === 'p28') {
    const c = C[lang].p28;
    return {
      title: c.title, description: c.desc, og: '/og/og-type-p.jpg', path: '/inertial-sensing/type-p/opus-inertial-p28', name: 'OPUS-Inertial-P28', short: 'P28', family: 'Type-P', sku: 'OPUS-Inertial-P28', schemaText: c.desc,
      properties: [['Size', '12 × 12 mm'], ['Power consumption', '80 mW typ.'], ['Gyroscope range', '±2000 °/s'], ['Accelerometer range', '±16 g'], ['Interfaces', 'UART, SPI, I2C']],
      eyebrow: smdEyebrow, h1: c.h1, lead: c.lead, image: p28, imageAlt: `OPUS-Inertial-P28 12 × 12 mm ${w.alum}`,
      kpis: [['12 × 12', 'mm', w.kSize], [num('0.5'), '°', w.kRp], ['1', 'kHz', w.kOdr], ['80', 'mW', w.kPow]],
      overview: { h: c.ovH, text: c.ov, key: c.key, apps: c.apps },
      sensors: { title: w.sensors, head: w.head.slice(0, 3), rows: [row(w.range, '±16 g', '±2000 °/s')] },
      tables: [
        { title: w.perf, rows: [row(w.rp, '0.5°'), row(w.hdg, '1°'), row(w.meas, w.to('1 kHz')), row(w.att, w.to('1 kHz'))] },
        { title: w.elec, rows: [row('VDDA, VDDIO', `1.8 V ${w.or2} 3.3 V`), row(w.power, w.typ('80 mW')), row(w.iface, 'UART, SPI, I²C')] },
        { title: w.mech, rows: [row(w.size, '≈ 12 × 12 mm'), row(w.mount, w.socket('PLCC-28')), row(w.cad, w.avail)] },
      ],
      footnote: c.foot,
      devkit: { h: c.dkH, code: 'OP020-007-P28-DK', image: p28Kit, alt: c.dkAlt, list: c.dk },
      order: { lead: c.ord, rows: ['OP020-007-P28-I', 'OP020-007-P28-A', 'OP020-007-P28-DK'].map((x, i) => [x, c.codes[i]]) },
      docs: [
        { title: w.gen, docs: [{ title: `P28 — ${w.ps}`, kind: 'PDF' }, { title: `P28 — ${w.fi}`, kind: 'PDF' }, { title: `P28 — ${w.sch}`, kind: 'PDF' }] },
        { title: w.sw, docs: [{ title: `P28 ${w.altium}`, kind: w.lib }, { title: `P28 — ${w.step}`, kind: 'STEP' }, manager] },
      ],
      faqs: c.faqs,
    };
  }
  if (id === 'p28-eh') {
    const c = C[lang].eh;
    const ps = '/docs/EN_PS_OPUS-Inertial-P28-EH_REV1.1.pdf';
    const fi = '/docs/EN_FI_OPUS-Inertial-P28-EH_REV1.2.pdf';
    return {
      title: c.title, description: c.desc, og: '/og/og-type-p.jpg', path: '/inertial-sensing/type-p/opus-inertial-p28-eh', name: 'OPUS-Inertial-P28-EH', short: 'P28-EH', family: 'Type-P', sku: 'OP020-007-P28-EH-A', schemaText: c.desc,
      properties: [['Size', '12.1 × 12.1 × 1.6 mm'], ['Weight', '1 g'], ['Accelerometer range', '±50 g'], ['Accelerometer bias stability', '16 µg'], ['Gyroscope range', '±4000 °/s'], ['Gyroscope bias stability', '3 °/h'], ['Power consumption', '80 mW typ.'], ['Operating temperature', '-40 °C to +85 °C'], ['Interfaces', 'UART, I2C, SPI'], ['Output data rate', 'Up to 1000 Hz']],
      eyebrow: `${smdEyebrow} / INS*`, h1: c.h1, lead: c.lead, heroNote: c.note, image: p28, imageAlt: `OPUS-Inertial-P28-EH 12 × 12 mm ${w.alum}`, ps,
      kpis: [['±50', 'g', w.kAcc], ['±4000', '°/s', w.kGyr], ['1', 'kHz', w.kOdr], ['80', 'mW', w.kPow]],
      overview: { h: c.ovH, text: c.ov, key: c.key, apps: c.apps }, diagram: { image: blockEh, alt: c.block },
      sensors: { title: w.sensors, head: w.head, rows: [
        row(w.range, '±50 g', '±4000 °/s', '±16 G'), row(w.nonlin, '0.2 %FS (&lt; 25 g)', '0.01 %FS', '0.25 %FS'), row(w.bias, '16 µg', '3 °/h', '—'), row(w.walk, '0.03 m/s/√h', '&lt; 0.25 °/√h', '—'),
        row(w.noise, '&lt; 90 µg/√Hz', '0.005 °/s/√Hz', '1.5 mG RMS'), row(w.bw, '500 Hz', '500 Hz', '—'), row(w.sr, '2000 Hz', '2000 Hz', '100 Hz'), row(w.or, w.to('1000 Hz'), w.to('1000 Hz'), '—'),
      ] },
      tables: [
        { title: w.perf, rows: [row(w.rpS, '0.4°'), row(w.rpD, '0.6°'), row(w.hdg, '1°'), row(w.att, w.to('1000 Hz'))] },
        { title: w.elec, rows: [row('VDDA', '3.3 V'), row('VDDIO', `1.8 V ${w.or2} 3.3 V`), row(w.power, w.typ('80 mW')), row(w.temp, '−40 … +85 °C'), row(w.iface, 'UART, I²C, SPI'), row(w.ext, 'SPI (BMP390)')] },
        { title: w.mech, rows: [row(w.size, '≈ 12.1 × 12.1 × 1.6 mm'), row(w.weight, '≈ 1 g'), row(w.mount, w.socket('PLCC-28')), row(w.cad, 'Altium Designer'), row(w.schem, w.avail)] },
      ],
      firmware: { lead: c.fwLead, notes: c.fw, fi },
      devkit: { h: c.dkH, code: 'OP020-007-P28-EH-I-DK · -A-DK', image: p28ehKit, alt: c.dkH.replace(/\.$/, ''), list: c.dk, manual: true },
      order: { lead: c.ord, rows: ['OP020-007-P28-EH-I', 'OP020-007-P28-EH-I-DK', 'OP020-007-P28-EH-A', 'OP020-007-P28-EH-A-DK', 'OP020-007-P28-EH-N', 'OP020-007-P28-EH-N-DK'].map((x, i) => [x, c.codes[i]]) },
      docs: [
        { title: w.gen, docs: [{ title: w.ps, kind: 'PDF', size: 'REV 1.1', href: ps }, { title: `P28-EH — ${w.ds}`, kind: 'PDF', size: 'REV 1.1' }, { title: w.fi, kind: 'PDF', size: 'REV 1.2', href: fi }, { title: `P28-EH — ${w.dk}`, kind: 'PDF', size: 'REV 1.2' }] },
        { title: w.sw, docs: [{ title: `P28-EH ${w.altium}`, kind: w.lib }, { title: `P28-EH — ${w.step}`, kind: 'STEP' }, { title: `P28-EH — ${w.sch}`, kind: 'PDF' }, manager] },
      ],
      faqs: c.faqs,
    };
  }
  const c = C[lang].reh;
  return {
    title: c.title, description: c.desc, og: '/og/og-type-r.jpg', path: '/inertial-sensing/type-r/opus-inertial-r-eh', name: 'OPUS-Inertial-R-EH', short: 'R-EH', family: 'Type-R', sku: 'OP020-016-11-EH', schemaText: c.desc,
    properties: [['Dimensions', '30 × 30 × 10 mm'], ['Power consumption', '220 mW typ.'], ['Output data rate', 'Up to 1 kHz'], ['Input voltage', '4.5 – 15 V'], ['Enclosure', 'Anodized aluminium']],
    eyebrow: c.eyebrow, h1: c.h1, lead: c.lead, image: rBlue, imageAlt: c.alt, readout: 'attitude',
    kpis: [[num('0.5'), '°', w.kRp], ['1', '°', w.kHdg], ['1', 'kHz', w.kOdr], ['220', 'mW', w.kPow]],
    overview: { h: c.ovH, text: c.ov, key: c.key, apps: c.apps }, diagram: { image: blockR, alt: c.block },
    sensors: { title: w.sensors, head: w.head, rows: [
      row(w.range, '±16 g', '±2000 °/s', '±8 G'), row(w.noise, '140 µg/√Hz', '0.005 °/s/√Hz', '1.5 mG RMS'), row(w.sr, '1000 Hz', '2000 Hz', '100 Hz'),
    ] },
    tables: [
      { title: w.perf, rows: [row(w.rp, '0.5°'), row(w.hdg, '1°'), row(w.meas, w.to('1 kHz')), row(w.att, w.to('1 kHz')), [w.alt, lang === 'en' ? '0 – 10,000 m' : '0 – 10.000 m'], row(w.altAcc, '± 0.05 mbar')] },
      { title: w.elec, rows: [row(w.vin, '4.5 – 15 V'), row(w.power, w.typ('220 mW')), row(w.iface, 'USB, UART, RS232*, CAN*'), row(w.defaults, 'USB VCOM, 921600 bps'), row('GPIO', 'SYNCIN, Reset')] },
      { title: w.mech, rows: [row(w.size, '30 × 30 × 10 mm'), row(w.material, w.alu), row(w.conn, 'Harting 15150122601000'), row(w.cad, w.avail)] },
    ],
    footnote: `* ${c.foot}`,
    firmware: { lead: c.fwLead },
    order: { lead: c.ord, builder: true },
    docs: [
      { title: w.gen, docs: [{ title: `R-EH — ${w.ps}`, kind: 'PDF' }, { title: `R-EH — ${w.fi}`, kind: 'PDF' }, { title: `R-EH — ${w.um}`, kind: 'PDF' }] },
      { title: w.sw, docs: [manager, { title: `R-EH — ${w.step}`, kind: 'STEP' }] },
    ],
    faqs: c.faqs,
  };
}
