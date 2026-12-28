// Product catalogue. Values come from the OPUS product specifications (PS),
// the 2026 Solutions Overview and the current opusembedded.com product pages.
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n';

type L = Record<Lang, string>;

import rlBlack from '../assets/products/r-l-black.png';
import rBlue from '../assets/products/r-blue.png';
import p20Module from '../assets/products/p20-module.png';
import p20Kit from '../assets/products/p20-devkit.png';
import p28Kit from '../assets/products/p28-kit-sensors.png';
import p28ehKit from '../assets/products/p28eh-kit-sensors.png';
import gModule from '../assets/products/g-module.png';

export type Status = 'available' | 'new' | 'coming-soon';

export interface SelectorProduct {
  id: string;
  name: string;
  family: 'Type-P' | 'Type-R' | 'Type-G';
  href: string;
  image: ImageMetadata;
  status: Status;
  form: 'SMD' | 'Rugged';
  functions: ('IMU' | 'AHRS' | 'VRU' | 'INS' | 'GNSS')[];
  interfaces: string[];
  size: string;
  powerMw: number | null;
  odrHz: number;
  gyroRange: string;
  accelRange: string;
  voltage: string;
  summary: L;
}

export const STATUS_LABEL: Record<Status, string> = {
  available: 'Available',
  new: 'New',
  'coming-soon': 'Coming soon',
};

export const PRODUCTS: SelectorProduct[] = [
  {
    id: 'p20',
    name: 'OPUS-Inertial-P20',
    family: 'Type-P',
    href: '/inertial-sensing/type-p/opus-inertial-p20',
    image: p20Kit,
    status: 'available',
    form: 'SMD',
    functions: ['IMU', 'AHRS'],
    interfaces: ['UART', 'SPI', 'I2C'],
    size: '10 × 10 × 1.6 mm',
    powerMw: 50,
    odrHz: 800,
    gyroRange: '±2000 °/s',
    accelRange: '±16 g',
    voltage: '1.8 V / 3.3 V',
    summary: { en: "The tiniest IMU / AHRS of the family. 0.5° roll & pitch, 1° heading with 50 mW consumption.", tr: "Ailenin en küçük IMU / AHRS’i. 50 mW tüketimle 0,5° roll & pitch, 1° heading.", de: "Die kleinste IMU / AHRS der Familie. 0,5° Roll & Pitch, 1° Heading bei 50 mW Leistungsaufnahme." },
  },
  {
    id: 'p28',
    name: 'OPUS-Inertial-P28',
    family: 'Type-P',
    href: '/inertial-sensing/type-p/opus-inertial-p28',
    image: p28Kit,
    status: 'available',
    form: 'SMD',
    functions: ['IMU', 'AHRS'],
    interfaces: ['UART', 'SPI', 'I2C'],
    size: '12 × 12 mm',
    powerMw: 80,
    odrHz: 1000,
    gyroRange: '±2000 °/s',
    accelRange: '±16 g',
    voltage: '1.8 V / 3.3 V',
    summary: { en: 'Small SMD IMU / AHRS with up to 1 kHz compensated measurement and attitude output.', tr: '1 kHz’e kadar kompanze ölçüm ve yönelim çıkışı sunan küçük SMD IMU / AHRS.', de: 'Kompakte SMD-IMU / AHRS mit bis zu 1 kHz kompensierter Mess- und Lageausgabe.' },
  },
  {
    id: 'p28-eh',
    name: 'OPUS-Inertial-P28-EH',
    family: 'Type-P',
    href: '/inertial-sensing/type-p/opus-inertial-p28-eh',
    image: p28ehKit,
    status: 'available',
    form: 'SMD',
    functions: ['IMU', 'AHRS'],
    interfaces: ['UART', 'SPI', 'I2C'],
    size: '12.1 × 12.1 × 1.6 mm',
    powerMw: 80,
    odrHz: 1000,
    gyroRange: '±4000 °/s',
    accelRange: '±50 g',
    voltage: '3.3 V (VDDIO 1.8 / 3.3 V)',
    summary: { en: "High performance model of the family. ±4000 °/s, ±50 g range. Low noise / bias. 0.4° roll & pitch.", tr: "Ailenin yüksek performanslı modeli. ±4000 °/s, ±50 g ölçüm aralığı. Düşük gürültü / bias. 0,4° roll & pitch.", de: "Das Hochleistungsmodell der Familie. ±4000 °/s, ±50 g Messbereich. Geringes Rauschen / Bias. 0,4° Roll & Pitch." },
  },
  {
    id: 'r-l',
    name: 'OPUS-Inertial-R-L',
    family: 'Type-R',
    href: '/inertial-sensing/type-r/opus-inertial-r-l',
    image: rlBlack,
    status: 'new',
    form: 'Rugged',
    functions: ['IMU', 'VRU'],
    interfaces: ['UART', 'USB*', 'RS422*'],
    size: '30 × 30 × 10 mm',
    powerMw: 220,
    odrHz: 1000,
    gyroRange: '±4000 °/s',
    accelRange: '±15 g',
    voltage: '4.5 – 5.5 V',
    summary: { en: "Low cost plug & play IMU / VRU. UART interface, USB or RS422 upon request. 3 °/h gyro bias.", tr: "Düşük maliyetli tak-çalıştır IMU / VRU. UART arayüzü, talep üzerine USB veya RS422. 3 °/h jiroskop bias.", de: "Kostengünstige Plug-&-Play-IMU / VRU. UART-Schnittstelle, USB oder RS422 auf Anfrage. 3 °/h Gyro-Bias." },
  },
  {
    id: 'r',
    name: 'OPUS-Inertial-R-EH',
    family: 'Type-R',
    href: '/inertial-sensing/type-r/opus-inertial-r-eh',
    image: rBlue,
    status: 'available',
    form: 'Rugged',
    functions: ['IMU', 'AHRS'],
    interfaces: ['USB', 'UART', 'RS232*', 'CAN*'],
    size: '30 × 30 × 10 mm',
    powerMw: 220,
    odrHz: 1000,
    gyroRange: '±2000 °/s',
    accelRange: '±16 g',
    voltage: '4.5 – 15 V',
    summary: { en: "Rugged high performance IMU / AHRS with on-board barometer and 1 kHz ODR.", tr: "Dahili barometreli ve 1 kHz ODR’li, dayanıklı yüksek performanslı IMU / AHRS.", de: "Robuste Hochleistungs-IMU / AHRS mit integriertem Barometer und 1 kHz ODR." },
  },
  {
    id: 'g',
    name: 'OPUS-Inertial-G',
    family: 'Type-G',
    href: '/inertial-sensing/type-g',
    image: gModule,
    status: 'new',
    form: 'Rugged',
    functions: ['IMU', 'AHRS', 'INS', 'GNSS'],
    interfaces: ['USB', 'UART', 'CAN*'],
    size: '31 × 31.5 × 10.5 mm',
    powerMw: 250,
    odrHz: 500,
    gyroRange: '±4000 °/s',
    accelRange: '±50 g',
    voltage: '4.5 – 30 V',
    summary: { en: "Low SWaP GNSS/INS: on-board GNSS, low noise gyroscope, accelerometer, magnetometer and barometer. MAVLink compatible.", tr: "Düşük SWaP GNSS/INS: dahili GNSS, düşük gürültülü jiroskop, ivmeölçer, manyetometre ve barometre. MAVLink uyumlu.", de: "Low-SWaP-GNSS/INS: integriertes GNSS, rauscharmes Gyroskop, Beschleunigungssensor, Magnetometer und Barometer. MAVLink-kompatibel." },
  },
];

export const FAMILIES: { id: string; name: string; href: string; image: ImageMetadata; kicker: L; blurb: L; points: Record<Lang, string[]> }[] = [
  {
    id: 'type-p', name: 'Type-P', href: '/inertial-sensing/type-p', image: p20Module,
    kicker: { en: 'SMD IMU / AHRS / INS', tr: 'SMD IMU / AHRS / INS', de: 'SMD-IMU / AHRS / INS' },
    blurb: {
      en: "Surface-mount modules from 10 × 10 mm. 1 kHz calibrated measurement with 50 mW consumption. I²C / UART / SPI interfaces.",
      tr: "10 × 10 mm’den başlayan yüzey montaj modüller. 50 mW tüketimle 1 kHz kalibre ölçüm. I²C / UART / SPI arayüzleri.",
      de: "SMD-Module ab 10 × 10 mm. Kalibrierte 1-kHz-Messung bei 50 mW Leistungsaufnahme. I²C- / UART- / SPI-Schnittstellen.",
    },
    points: {
      en: ['P20 · 10 × 10 mm · 50 mW', 'P28 · 12 × 12 mm · 80 mW', 'P28-EH · low noise, extended range'],
      tr: ['P20 · 10 × 10 mm · 50 mW', 'P28 · 12 × 12 mm · 80 mW', 'P28-EH · düşük gürültü, geniş aralık'],
      de: ['P20 · 10 × 10 mm · 50 mW', 'P28 · 12 × 12 mm · 80 mW', 'P28-EH · rauscharm, erweiterter Bereich'],
    },
  },
  {
    id: 'type-r', name: 'Type-R', href: '/inertial-sensing/type-r', image: rlBlack,
    kicker: { en: 'Rugged IMU / AHRS', tr: 'Dayanıklı IMU / AHRS', de: 'Robuste IMU / AHRS' },
    blurb: {
      en: "30 × 30 × 10 mm anodized-aluminum enclosures. Plug & play sensing solutions for UAVs, UGVs and robots.",
      tr: "30 × 30 × 10 mm eloksallı alüminyum gövde. İHA’lar, İKA’lar ve robotlar için tak-çalıştır algılama çözümleri.",
      de: "Eloxierte Aluminiumgehäuse mit 30 × 30 × 10 mm. Plug-&-Play-Sensorlösungen für UAVs, UGVs und Roboter.",
    },
    points: {
      en: ['R-L · cost-optimised, ±4000 °/s', 'R-EH · lower noise / bias', 'Up to 1 kHz attitude'],
      tr: ['R-L · maliyet odaklı, ±4000 °/s', 'R-EH · düşük gürültü / bias', '1 kHz’e kadar yönelim'],
      de: ['R-L · kostenoptimiert, ±4000 °/s', 'R-EH · geringeres Rauschen / Bias', 'Bis zu 1 kHz Lageausgabe'],
    },
  },
  {
    id: 'type-g', name: 'Type-G', href: '/inertial-sensing/type-g', image: gModule,
    kicker: { en: 'Rugged GNSS-INS', tr: 'Dayanıklı GNSS-INS', de: 'Robustes GNSS-INS' },
    blurb: {
      en: "On-board GNSS, IMU and barometer with proprietary INS filtering. Outputs 250 Hz integrated position. MAVLink compatible.",
      tr: "Özgün INS filtrelemeli dahili GNSS, IMU ve barometre. 250 Hz entegre konum çıkışı. MAVLink uyumlu.",
      de: "Integriertes GNSS, IMU und Barometer mit eigener INS-Filterung. 250 Hz integrierte Positionsausgabe. MAVLink-kompatibel.",
    },
    points: {
      en: ['31 × 31.5 × 10.5 mm · 17 g', '500 Hz attitude · 250 Hz position', '4.5 – 30 V input'],
      tr: ['31 × 31,5 × 10,5 mm · 17 g', '500 Hz yönelim · 250 Hz konum', '4,5 – 30 V giriş'],
      de: ['31 × 31,5 × 10,5 mm · 17 g', '500 Hz Lage · 250 Hz Position', '4,5 – 30 V Eingang'],
    },
  },
];
