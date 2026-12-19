// Product catalogue. Values come from the OPUS product specifications (PS),
// the 2026 Solutions Overview and the current opusembedded.com product pages.
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n';

type L = Record<Lang, string>;

import rlBlack from '../assets/products/r-l-black.png';
import rBlue from '../assets/products/r-blue.png';
import p20Module from '../assets/products/p20-module.png';
import p28Module from '../assets/products/p28-module.png';
import p28ehKit from '../assets/products/p28eh-devkit.png';
import nModule from '../assets/products/n-module.png';
import gModule from '../assets/products/g-module.png';

export type Status = 'available' | 'new' | 'coming-soon';

export interface SelectorProduct {
  id: string;
  name: string;
  family: 'Type-P' | 'Type-R' | 'Type-G' | 'Type-N';
  href: string;
  image: ImageMetadata;
  status: Status;
  form: 'SMD' | 'Rugged' | 'PCB module';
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
    href: '/inertial-sensing/type-p',
    image: p20Module,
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
    summary: { en: 'The tiniest IMU / AHRS of the family. 0.5° roll & pitch, 1° heading at 50 mW.', tr: 'Ailenin en küçük IMU / AHRS’i. 50 mW’ta 0,5° roll & pitch, 1° heading.', de: 'Die kleinste IMU / AHRS der Familie. 0,5° Roll & Pitch, 1° Heading bei 50 mW.' },
  },
  {
    id: 'p28',
    name: 'OPUS-Inertial-P28',
    family: 'Type-P',
    href: '/inertial-sensing/type-p',
    image: p28Module,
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
    href: '/inertial-sensing/type-p#p28-eh',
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
    summary: { en: '±50 g, ±4000 °/s, 16 µg accel bias and 0.4° static roll / pitch in a 1 g SMD package. −40 to +85 °C.', tr: '1 g’lık SMD pakette ±50 g, ±4000 °/s, 16 µg ivme bias’ı ve 0,4° statik roll / pitch. −40 ile +85 °C.', de: '±50 g, ±4000 °/s, 16 µg Beschleunigungs-Bias und 0,4° statisch Roll / Pitch im 1-g-SMD-Gehäuse. −40 bis +85 °C.' },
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
    interfaces: ['RS422', 'USB*', 'UART*'],
    size: '30 × 30 × 10 mm',
    powerMw: 220,
    odrHz: 1000,
    gyroRange: '±4000 °/s',
    accelRange: '±15 g',
    voltage: '4.5 – 5.5 V',
    summary: { en: 'The smallest plug & play rugged IMU / VRU. RS422, 13 g, 3 °/h gyro bias stability.', tr: 'En küçük tak-çalıştır dayanıklı IMU / VRU. RS422, 13 g, 3 °/h jiroskop bias kararlılığı.', de: 'Die kleinste robuste Plug-&-Play-IMU / VRU. RS422, 13 g, 3 °/h Gyro-Bias-Stabilität.' },
  },
  {
    id: 'r',
    name: 'OPUS-Inertial-R / R-EH',
    family: 'Type-R',
    href: '/inertial-sensing/type-r',
    image: rBlue,
    status: 'available',
    form: 'Rugged',
    functions: ['IMU', 'AHRS'],
    interfaces: ['USB', 'UART', 'RS232', 'CAN*'],
    size: '30 × 30 × 10 mm',
    powerMw: 220,
    odrHz: 1000,
    gyroRange: '±2000 °/s',
    accelRange: '±16 g',
    voltage: '4.5 – 15 V',
    summary: { en: 'Rugged anodized-aluminium IMU / AHRS with on-board barometer and 1 kHz attitude.', tr: 'Dahili barometreli ve 1 kHz yönelim çıkışlı, eloksallı alüminyum gövdeli dayanıklı IMU / AHRS.', de: 'Robuste IMU / AHRS im eloxierten Aluminiumgehäuse mit integriertem Barometer und 1 kHz Lageausgabe.' },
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
    interfaces: ['USB', 'UART', 'CAN FD'],
    size: '31 × 31.5 × 10.5 mm',
    powerMw: 250,
    odrHz: 500,
    gyroRange: '±4000 °/s',
    accelRange: '±50 g',
    voltage: '4.5 – 30 V',
    summary: { en: 'Smallest plug & play GNSS/INS: on-board GNSS, ±50 g / ±4000 °/s IMU, magnetometer and barometer in 17 g. MAVLink.', tr: 'En küçük tak-çalıştır GNSS/INS: 17 g’da dahili GNSS, ±50 g / ±4000 °/s IMU, manyetometre ve barometre. MAVLink.', de: 'Kleinstes Plug-&-Play-GNSS/INS: integriertes GNSS, ±50 g / ±4000 °/s IMU, Magnetometer und Barometer bei 17 g. MAVLink.' },
  },
  {
    id: 'n',
    name: 'OPUS-Inertial-N',
    family: 'Type-N',
    href: '/inertial-sensing/type-n',
    image: nModule,
    status: 'coming-soon',
    form: 'PCB module',
    functions: ['IMU', 'AHRS', 'INS', 'GNSS'],
    interfaces: ['UART', 'SPI'],
    size: '14 × 20 mm',
    powerMw: 250,
    odrHz: 800,
    gyroRange: '±2000 °/s',
    accelRange: '±16 g',
    voltage: '1.8 – 5 V',
    summary: { en: 'Tiny GNSS / INS module with built-in spoof detection and on-board MMCX connector.', tr: 'Dahili spoof tespiti ve kart üstü MMCX konnektörlü mini GNSS / INS modülü.', de: 'Winziges GNSS / INS-Modul mit integrierter Spoofing-Erkennung und MMCX-Anschluss.' },
  },
];

export const FAMILIES: { id: string; name: string; href: string; image: ImageMetadata; kicker: L; blurb: L; points: Record<Lang, string[]> }[] = [
  {
    id: 'type-p', name: 'Type-P', href: '/inertial-sensing/type-p', image: p20Module,
    kicker: { en: 'SMD IMU / AHRS / INS', tr: 'SMD IMU / AHRS / INS', de: 'SMD-IMU / AHRS / INS' },
    blurb: {
      en: 'Surface-mount modules from 10 × 10 mm. Solder them onto your board and get calibrated 1 kHz data from 50 mW.',
      tr: '10 × 10 mm’den başlayan yüzey montaj modüller. Kartınıza lehimleyin, 50 mW ile kalibre edilmiş 1 kHz veri alın.',
      de: 'SMD-Module ab 10 × 10 mm. Auf Ihre Platine löten und kalibrierte 1-kHz-Daten bei nur 50 mW erhalten.',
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
      en: '30 × 30 × 10 mm anodized-aluminium enclosures. Plug & play rugged sensing for UAVs, robots and gimbals.',
      tr: '30 × 30 × 10 mm eloksallı alüminyum gövde. İHA’lar, robotlar ve gimballer için tak-çalıştır dayanıklı algılama.',
      de: 'Eloxierte Aluminiumgehäuse mit 30 × 30 × 10 mm. Robuste Plug-&-Play-Sensorik für UAVs, Roboter und Gimbals.',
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
      en: 'On-board GNSS, IMU and barometer fused into a 250 Hz position solution. Speaks MAVLink out of the box.',
      tr: 'Dahili GNSS, IMU ve barometre; 250 Hz konum çözümünde birleşir. Kutudan çıktığı gibi MAVLink konuşur.',
      de: 'Integriertes GNSS, IMU und Barometer, fusioniert zu einer 250-Hz-Positionslösung. Spricht MAVLink ab Werk.',
    },
    points: {
      en: ['31 × 31.5 × 10.5 mm · 17 g', '500 Hz attitude · 250 Hz position', '4.5 – 30 V input'],
      tr: ['31 × 31,5 × 10,5 mm · 17 g', '500 Hz yönelim · 250 Hz konum', '4,5 – 30 V giriş'],
      de: ['31 × 31,5 × 10,5 mm · 17 g', '500 Hz Lage · 250 Hz Position', '4,5 – 30 V Eingang'],
    },
  },
];
