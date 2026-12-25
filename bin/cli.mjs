#!/usr/bin/env node
import { checkSetbacks, checkSheetFit } from '../src/preflight.mjs';

const args = process.argv.slice(2);
if (args.includes('--help') || args.length === 0) {
  console.log('Usage: plot-plan-preflight --lot-w 80 --lot-d 120 --scale 20 --sheet letter');
  process.exit(0);
}
const getNum = (flag, def) => (args.indexOf(flag) >= 0 ? Number(args[args.indexOf(flag) + 1]) : def);
const getStr = (flag, def) => (args.indexOf(flag) >= 0 ? args[args.indexOf(flag) + 1] : def);
const lotWidthFt = getNum('--lot-w', 80);
const lotDepthFt = getNum('--lot-d', 120);
const scaleFtPerInch = getNum('--scale', 20);
const sheet = getStr('--sheet', 'letter');
console.log(
  JSON.stringify(
    {
      fit: checkSheetFit({ lotWidthFt, lotDepthFt, scaleFtPerInch, sheet }),
      sampleSetbacks: checkSetbacks({
        lotWidthFt,
        lotDepthFt,
        structureRect: { x: 12, y: 25, width: 40, depth: 36 },
        minSetbacks: { front: 20, rear: 15, left: 5, right: 5 },
      }),
    },
    null,
    2,
  ),
);
