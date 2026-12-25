import assert from 'node:assert/strict';
import test from 'node:test';
import { checkSetbacks, checkSheetFit, pdfPointsForFeet, polygonArea, validateDxfR12 } from '../src/preflight.mjs';

test('100 ft at 1"=20\' equals exactly 360.000 PDF points', () => {
  assert.equal(pdfPointsForFeet(100, 20), 360);
});

test('80x120 ft residential lot fits ANSI Letter landscape at 1"=20\'', () => {
  const fit = checkSheetFit({ lotWidthFt: 80, lotDepthFt: 120, scaleFtPerInch: 20, sheet: 'letter' });
  assert.equal(fit.fitsLandscape, true);
  assert.equal(fit.pointsFor100Ft, 360);
});

test('polygonArea computes exact rectangular footprint', () => {
  assert.equal(polygonArea([[0, 0], [40, 0], [40, 25], [0, 25]]), 1000);
});

test('checkSetbacks flags rear violation cleanly', () => {
  const res = checkSetbacks({
    lotWidthFt: 60,
    lotDepthFt: 100,
    structureRect: { x: 10, y: 25, width: 30, depth: 70 },
    minSetbacks: { front: 20, rear: 15, left: 5, right: 5 },
  });
  assert.equal(res.pass, false);
  assert.equal(res.violations[0].side, 'rear');
});

test('validateDxfR12 extracts CAD layers and verifies $INSUNITS', () => {
  const sample = '0\nSECTION\n2\nHEADER\n9\n$INSUNITS\n70\n2\n0\nENDSEC\n0\nSECTION\n2\nENTITIES\n0\nLINE\n8\nPARCEL\n0\nENDSEC\n0\nEOF\n';
  const res = validateDxfR12(sample);
  assert.equal(res.valid, true);
  assert.deepEqual(res.layers, ['PARCEL']);
});
