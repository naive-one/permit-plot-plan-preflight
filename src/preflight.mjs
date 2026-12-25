export const ANSI_SHEETS = {
  letter: { widthIn: 8.5, heightIn: 11, label: 'ANSI Letter (8.5" x 11")' },
  tabloid: { widthIn: 11, heightIn: 17, label: 'ANSI Tabloid (11" x 17")' },
  a4: { widthIn: 8.2677, heightIn: 11.6929, label: 'ISO A4 (210mm x 297mm)' },
};

export function pdfPointsForFeet(feet, scaleFtPerInch = 20) {
  if (!(feet > 0) || !(scaleFtPerInch > 0)) throw new Error('feet and scaleFtPerInch must be positive');
  return (feet / scaleFtPerInch) * 72;
}

export function polygonArea(points) {
  if (!Array.isArray(points) || points.length < 3) return 0;
  let sum = 0;
  for (let i = 0; i < points.length; i++) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[(i + 1) % points.length];
    sum += x1 * y2 - x2 * y1;
  }
  return Math.abs(sum) / 2;
}

export function checkSetbacks({ lotWidthFt, lotDepthFt, structureRect, minSetbacks }) {
  const { x, y, width, depth } = structureRect;
  const actual = {
    left: Number(x.toFixed(2)),
    right: Number((lotWidthFt - (x + width)).toFixed(2)),
    front: Number(y.toFixed(2)),
    rear: Number((lotDepthFt - (y + depth)).toFixed(2)),
  };
  const violations = [];
  for (const side of ['front', 'rear', 'left', 'right']) {
    const req = minSetbacks?.[side] ?? 0;
    if (actual[side] < req) {
      violations.push({ side, actualFt: actual[side], requiredFt: req, shortfallFt: Number((req - actual[side]).toFixed(2)) });
    }
  }
  return { pass: violations.length === 0, actualFt: actual, violations };
}

export function checkSheetFit({ lotWidthFt, lotDepthFt, scaleFtPerInch = 20, sheet = 'letter', marginIn = 0.5 }) {
  const spec = ANSI_SHEETS[sheet];
  if (!spec) throw new Error(`Unknown sheet: ${sheet}`);
  const usableW = spec.heightIn - marginIn * 2;
  const usableH = spec.widthIn - marginIn * 2;
  const neededW = lotWidthFt / scaleFtPerInch;
  const neededH = lotDepthFt / scaleFtPerInch;
  return {
    sheet: spec.label,
    scale: `1" = ${scaleFtPerInch}'`,
    fitsLandscape: neededW <= usableW && neededH <= usableH,
    drawingInches: { width: Number(neededW.toFixed(3)), height: Number(neededH.toFixed(3)) },
    usableInches: { width: Number(usableW.toFixed(3)), height: Number(usableH.toFixed(3)) },
    pointsFor100Ft: Number(pdfPointsForFeet(100, scaleFtPerInch).toFixed(3)),
  };
}

export function validateDxfR12(dxfText) {
  const issues = [];
  if (!dxfText.includes('SECTION') || !dxfText.includes('ENTITIES') || !dxfText.includes('EOF')) {
    issues.push('Missing required DXF SECTION/ENTITIES/EOF structure');
  }
  if (!dxfText.includes('$INSUNITS')) {
    issues.push('Missing $INSUNITS header (2 = feet for US permit CAD)');
  }
  const layers = [...new Set([...dxfText.matchAll(/\n8\n([^\r\n]+)/g)].map((m) => m[1].trim()))];
  return { valid: issues.length === 0, layers, issues };
}
