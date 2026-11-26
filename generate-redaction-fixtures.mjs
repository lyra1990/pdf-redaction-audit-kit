#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const outDir = path.join(import.meta.dirname, 'samples');
fs.mkdirSync(outDir, { recursive: true });

function buildMinimalPdf(streamBody, authorMeta = 'Opposing Counsel Draft v4') {
  const objs = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    `5 0 obj\n<< /Length ${Buffer.byteLength(streamBody, 'utf8')} >>\nstream\n${streamBody}\nendstream\nendobj\n`,
    `6 0 obj\n<< /Title (Synthetic Redaction Audit Fixture) /Author (${authorMeta}) /Creator (Legacy Editor) >>\nendobj\n`,
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const o of objs) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += o;
  }
  const xrefPos = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R /Info 6 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;
  return pdf;
}

// 01: Fake black rectangle drawn ON TOP of selectable text
fs.writeFileSync(
  path.join(outDir, '01-fake-black-box-overlay.pdf'),
  buildMinimalPdf([
    'BT /F1 14 Tf 72 700 Td (PUBLIC EXHIBIT A - SYNTHETIC TEST) Tj ET',
    'BT /F1 12 Tf 72 650 Td (Confidential Witness SSN: 000-12-3456) Tj ET',
    '0 0 0 rg 215 646 110 18 re f',
  ].join('\n'))
);

// 02: Invisible OCR text layer (3 Tr) under visual blackout bar
fs.writeFileSync(
  path.join(outDir, '02-invisible-ocr-layer-leak.pdf'),
  buildMinimalPdf([
    'BT /F1 14 Tf 72 700 Td (SCANNED FOIA RELEASE - SYNTHETIC TEST) Tj ET',
    'BT 3 Tr /F1 12 Tf 72 650 Td (Unredacted Settlement Amount: $4,250,000) Tj ET',
    '0 0 0 rg 70 644 260 20 re f',
  ].join('\n'))
);

console.log('Generated 2 synthetic PDF redaction audit fixtures in ./samples/');
