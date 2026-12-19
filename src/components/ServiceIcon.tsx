import { Bot, Box, CircuitBoard, Code, Cpu, HeartPulse, ScanEye } from 'lucide-react';
import type { Service } from '../data/services';

const map = { cpu: Cpu, circuit: CircuitBoard, box: Box, bot: Bot, eye: ScanEye, code: Code, heart: HeartPulse };

export function ServiceIcon({ icon }: { icon: Service['icon'] }) {
  const I = map[icon];
  return (
    <span className="icon-box">
      <I />
    </span>
  );
}
