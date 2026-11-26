# PDF Fake-Redaction & Metadata Leak Test Suite

A zero-dependency, MIT-licensed synthetic PDF generator for testing **forensic PDF redaction verification tools** against "black rectangle overlay" vulnerabilities, invisible `3 Tr` OCR text layers, and unstripped `/Info` metadata.

## What's Inside (`node generate-redaction-fixtures.mjs`)

| Fixture | Simulated Redaction Failure | Expected Security Audit Result |
| :--- | :--- | :--- |
| `01-fake-black-box-overlay.pdf` | Solid black `re f` rectangle drawn directly *over* selectable `SSN: 000-12-3456` text | **CRITICAL FAIL**: `Ctrl+A / Ctrl+C` extracts hidden text underneath black box |
| `02-invisible-ocr-layer-leak.pdf` | Text rendered in PDF `3 Tr` (invisible rendering mode) beneath visual blackout area | **CRITICAL FAIL**: Invisible searchable OCR glyphs remain in content stream |

## Quick Start

```bash
node generate-redaction-fixtures.mjs
```

## True Physical PDF Sanitization Checklist

1. **Never rely on vector overlays (`/Subtype /Square` or black `re f` paths)**: PDF content streams retain every `Tj`/`TJ` string unless glyphs are physically excised or pages are rasterized into flat bitmap streams.
2. **Audit invisible `3 Tr` OCR layers**: Scanned legal/FOIA documents carry invisible text layers that survive visual image edits.
3. **Strip `/Info`, XMP `/Metadata`, and `/Prev` incremental revisions**: Always rewrite sanitized documents as a single clean cross-reference revision and re-parse the exported bytes to verify `0` surviving tokens.

## Free 100% Air-Gapped Browser Redaction Verifier & Burn-In Tool

To audit PDFs for fake black-box redactions or apply 300 DPI physical burn-in redaction + Bates stamping **100% offline in browser memory** (zero cloud APIs, zero server uploads):
- **[RedactVerify — Air-Gapped PDF Unredact Scanner & Physical Redaction Tool](https://redactverify.com/)**

## License

MIT
