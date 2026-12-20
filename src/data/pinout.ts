import type { L } from '../i18n';
import { projects } from './projects';
import { skills } from './skills';
import type { Project } from './types';

/**
 * Capabilities as a "pinout": blocks of pins. Each pin is a technology the team uses.
 * `k` are lowercase keywords matched against each project's tech list, so "used in" always
 * points at published projects. A pin with no project and no skill description is dropped.
 */
interface PinDef {
  name: string;
  k: string[];
}
interface BlockDef {
  id: string;
  name: L;
  pins: PinDef[];
}

const defs: BlockDef[] = [
  {
    id: 'mcu',
    name: { en: 'Microcontrollers', ar: 'المتحكمات الدقيقة' },
    pins: [
      { name: 'STM32 F1 / F4', k: ['stm32'] },
      { name: 'ESP32 · S3 · C6', k: ['esp32'] },
      { name: 'nRF52840', k: ['nrf52840'] },
      { name: 'Arduino / AVR', k: ['arduino', 'avr'] },
    ],
  },
  {
    id: 'fw',
    name: { en: 'Firmware', ar: 'البرمجيات المدمجة' },
    pins: [
      { name: 'Embedded C / C++', k: ['embedded c', 'c99', 'c/c++', 'c++'] },
      { name: 'FreeRTOS', k: ['freertos'] },
      { name: 'Zephyr RTOS', k: ['zephyr'] },
      { name: 'ESP-IDF', k: ['esp-idf'] },
      { name: 'AUTOSAR Classic', k: ['autosar'] },
      { name: 'Bootloaders & OTA', k: ['bootloader', 'mcuboot'] },
    ],
  },
  {
    id: 'bus',
    name: { en: 'Buses & networks', ar: 'الشبكات وخطوط الاتصال' },
    pins: [
      { name: 'CAN', k: ['can 2.0', 'can bus'] },
      { name: 'BLE', k: ['ble', 'bluetooth'] },
      { name: 'Wi-Fi', k: ['wi-fi', 'wifi'] },
      { name: 'LoRa / Sub-GHz', k: ['lora', 'sub-ghz'] },
      { name: 'MQTT', k: ['mqtt'] },
      { name: 'UART · DMA', k: ['dma', 'uart'] },
    ],
  },
  {
    id: 'hw',
    name: { en: 'Hardware design', ar: 'تصميم الهاردوير' },
    pins: [
      { name: 'KiCad', k: ['kicad'] },
      { name: 'Battery & power', k: ['li-po', 'li-ion', 'ina226', 'bms'] },
      { name: 'Sensor integration', k: ['mpu', 'max30', 'ds18b20', 'pt100', 'ldr', 'lidar'] },
      { name: 'Motor drivers', k: ['l293d', 'foc', 'bldc', 'rz7899'] },
      { name: 'Proteus', k: ['proteus'] },
    ],
  },
  {
    id: 'ctl',
    name: { en: 'Control & automation', ar: 'التحكم والأتمتة' },
    pins: [
      { name: 'MATLAB / Simulink', k: ['matlab', 'simulink', 'simscape'] },
      { name: 'Control systems', k: ['pid'] },
      { name: 'PLC', k: ['plc', 'tia portal'] },
      { name: 'SCADA / WinCC', k: ['scada', 'wincc'] },
      { name: 'HMI design', k: ['hmi'] },
      { name: 'Node-RED', k: ['node-red'] },
    ],
  },
  {
    id: 'robo',
    name: { en: 'Robotics & mechanical', ar: 'الروبوتات والميكانيكا' },
    pins: [
      { name: 'ROS 2', k: ['ros 2'] },
      { name: 'Nav2 · SLAM', k: ['nav2', 'slam'] },
      { name: 'Gazebo', k: ['gazebo'] },
      { name: 'SolidWorks', k: ['solidworks'] },
      { name: 'CadQuery', k: ['cadquery'] },
      { name: '3D printing & molding', k: ['3d printing', 'injection molding', 'fdm'] },
    ],
  },
  {
    id: 'sw',
    name: { en: 'AI & software', ar: 'الذكاء الاصطناعي والسوفت وير' },
    pins: [
      { name: 'Python', k: ['python'] },
      { name: 'PyTorch', k: ['pytorch'] },
      { name: 'Computer vision', k: ['yolo', 'opencv'] },
      { name: 'scikit-learn', k: ['scikit-learn', 'lightgbm'] },
      { name: 'FastAPI', k: ['fastapi'] },
      { name: 'React', k: ['react', 'next.js'] },
      { name: 'Node.js', k: ['node.js'] },
      { name: 'PostgreSQL', k: ['postgresql', 'prisma'] },
    ],
  },
];

export interface Pin {
  code: string;
  name: string;
  text?: L;
  used: Project[];
}
export interface Block {
  id: string;
  name: L;
  pins: Pin[];
  used: Project[];
}

const hay = new Map(projects.map((p) => [p.id, p.tech.join(' | ').toLowerCase()]));
const matches = (k: string[]) => projects.filter((p) => k.some((w) => hay.get(p.id)!.includes(w)));

export const pinout: Block[] = defs.map((b) => {
  const pins = b.pins
    .map((pd) => ({ pd, used: matches(pd.k), skill: skills.find((s) => s.name.toLowerCase() === pd.name.toLowerCase()) }))
    .filter((x) => x.used.length || x.skill)
    .map((x, i) => ({ code: `P${String(i + 1).padStart(2, '0')}`, name: x.pd.name, text: x.skill?.text, used: x.used }));
  const counts = new Map<string, { p: Project; n: number }>();
  pins.forEach((pin) => pin.used.forEach((p) => counts.set(p.id, { p, n: (counts.get(p.id)?.n ?? 0) + 1 })));
  const used = [...counts.values()].sort((a, b) => b.n - a.n).map((x) => x.p);
  return { id: b.id, name: b.name, pins, used };
});

/** Short project name for compact lists: the part before ":" or "—". */
export const shortTitle = (t: string) => t.split(/[:—]/)[0].trim();
