---
description: Guardrails for static HTML mirroring, asset localization, and stylesheet verification.
---

# Static Site & Asset Localization Rules

1. **Never rewrite `<link>` with `<a>` regexes:** When localizing navigation links in HTML files, scope regexes strictly to `<a\b...href=...>` tags—never run generic `href=` replacements that can overwrite `<link rel="stylesheet">`.
2. **Verify exact on-disk asset filenames:** HTTrack-mirrored CSS/JS assets may carry hash suffixes on disk (e.g., `style1f4a.css` instead of `style.css`). Whenever mixing freshly fetched HTML with mirrored assets, resolve every `<link rel="stylesheet">` and `<script src>` against actual files on disk.
3. **Post-edit stylesheet check:** After any bulk HTML link/asset rewrite, verify HTTP `200` (or `Test-Path`) for every stylesheet referenced in at least one page per directory level (`./`, `page/`, `tin-tuc/`, `san-pham/`).
