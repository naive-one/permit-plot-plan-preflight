#!/usr/bin/env node
import readline from 'node:readline';
import { checkSetbacks, checkSheetFit, validateDxfR12 } from '../src/preflight.mjs';

const TOOLS = [
  {
    name: 'check_sheet_fit',
    description: 'Verify whether a residential parcel fits on ANSI Letter/Tabloid at exact architectural scale (e.g. 1"=20\').',
    inputSchema: {
      type: 'object',
      properties: {
        lotWidthFt: { type: 'number' },
        lotDepthFt: { type: 'number' },
        scaleFtPerInch: { type: 'number', default: 20 },
        sheet: { type: 'string', enum: ['letter', 'tabloid', 'a4'], default: 'letter' },
      },
      required: ['lotWidthFt', 'lotDepthFt'],
    },
  },
  {
    name: 'check_setbacks',
    description: 'Validate 4-side residential setbacks (front/rear/left/right) in feet.',
    inputSchema: {
      type: 'object',
      properties: {
        lotWidthFt: { type: 'number' },
        lotDepthFt: { type: 'number' },
        structureRect: { type: 'object' },
        minSetbacks: { type: 'object' },
      },
      required: ['lotWidthFt', 'lotDepthFt', 'structureRect'],
    },
  },
];

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
const reply = (id, result) => process.stdout.write(`${JSON.stringify({ jsonrpc: '2.0', id, result })}\n`);
rl.on('line', (line) => {
  if (!line.trim()) return;
  const msg = JSON.parse(line);
  if (msg.method === 'initialize') {
    reply(msg.id, {
      protocolVersion: '2024-11-05',
      capabilities: { tools: {} },
      serverInfo: { name: 'permit-plot-plan-preflight', version: '1.0.0' },
    });
  } else if (msg.method === 'tools/list') {
    reply(msg.id, { tools: TOOLS });
  } else if (msg.method === 'tools/call') {
    const { name, arguments: a = {} } = msg.params || {};
    const out =
      name === 'check_sheet_fit'
        ? checkSheetFit(a)
        : name === 'check_setbacks'
          ? checkSetbacks(a)
          : validateDxfR12(String(a.dxf || ''));
    reply(msg.id, { content: [{ type: 'text', text: JSON.stringify(out, null, 2) }] });
  }
});
