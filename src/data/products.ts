// Product catalogue. Values come from the OPUS product specifications (PS),
// the 2026 Solutions Overview and the current opusembedded.com product pages.
import type { ImageMetadata } from 'astro';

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
  summary: string;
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
    summary: 'The tiniest IMU / AHRS of the family. 0.5° roll & pitch, 1° heading at 50 mW.',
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
    summary: 'Small SMD IMU / AHRS with up to 1 kHz compensated measurement and attitude output.',
  },
  {
    id: 'p28-eh',
    name: 'OPUS-Inertial-P28-EH',
    family: 'Type-P',
    href: '/inertial-sensing/type-p',
    image: p28ehKit,
    status: 'available',
    form: 'SMD',
    functions: ['IMU', 'AHRS'],
    interfaces: ['UART', 'SPI', 'I2C'],
    size: '12 × 12 mm',
    powerMw: 90,
    odrHz: 1000,
    gyroRange: '±4000 °/s',
    accelRange: '±50 g',
    voltage: '1.8 V / 3.3 V',
    summary: 'Extended range and lower noise / bias variant for highly dynamic platforms.',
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
    summary: 'The smallest plug & play rugged IMU / VRU. RS422, 13 g, 3 °/h gyro bias stability.',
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
    summary: 'Rugged anodized-aluminium IMU / AHRS with on-board barometer and 1 kHz attitude.',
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
    size: '31 × 31 × 10 mm',
    powerMw: 250,
    odrHz: 500,
    gyroRange: '—',
    accelRange: '—',
    voltage: '4.5 – 30 V',
    summary: 'Rugged GNSS-INS with on-board GNSS, IMU and barometer. MAVLink compatible.',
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
    summary: 'Tiny GNSS / INS module with built-in spoof detection and on-board MMCX connector.',
  },
];

export const FAMILIES = [
  {
    id: 'type-p',
    name: 'Type-P',
    kicker: 'SMD IMU / AHRS / INS',
    href: '/inertial-sensing/type-p',
    image: p20Module,
    blurb: 'Surface-mount modules from 10 × 10 mm. Solder them onto your board and get calibrated 1 kHz data from 50 mW.',
    points: ['P20 · 10 × 10 mm · 50 mW', 'P28 · 12 × 12 mm · 80 mW', 'P28-EH · low noise, extended range'],
  },
  {
    id: 'type-r',
    name: 'Type-R',
    kicker: 'Rugged IMU / AHRS',
    href: '/inertial-sensing/type-r',
    image: rlBlack,
    blurb: '30 × 30 × 10 mm anodized-aluminium enclosures. Plug & play rugged sensing for UAVs, robots and gimbals.',
    points: ['R-L · cost-optimised, ±4000 °/s', 'R-EH · lower noise / bias', 'Up to 1 kHz attitude'],
  },
  {
    id: 'type-g',
    name: 'Type-G',
    kicker: 'Rugged GNSS-INS',
    href: '/inertial-sensing/type-g',
    image: gModule,
    blurb: 'On-board GNSS, IMU and barometer fused into a 250 Hz position solution. Speaks MAVLink out of the box.',
    points: ['31 × 31 × 10 mm', '500 Hz attitude · 250 Hz position', '4.5 – 30 V input'],
  },
] as const;
