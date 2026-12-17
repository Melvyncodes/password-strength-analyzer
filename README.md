# Pattern Bench
A private educational analyzer for fictional password samples. Select a preset or type up to 256 UTF-16 units in the masked field. The live readout counts Unicode code points, flags short samples, checks five familiar bases, detects whole-sample repetition and looks for forward or backward four-character runs. Clear erases the input. No analytics, server, browser storage or external assets.

## Run
From the repository root, run `python -m http.server 8000` and visit http://localhost:8000/. Run `node --test` with a modern Node.js installation. GitHub Pages serves the root directly.

## How it works
`analyze.mjs` keeps the length of the original input and normalizes a copy for pattern matching. `app.mjs` updates the masked field and readout. `index.html` includes three practice presets. A clear readout only means these specific checks found nothing. This is not a breach lookup, crack-time estimate or production password validator.

## Design references
[Dropbox zxcvbn](https://github.com/dropbox/zxcvbn) inspired feedback about recognizable patterns and keyboard runs. [NIST SP 800-63B-4, Passwords](https://pages.nist.gov/800-63-4/sp800-63b.html) informed the length benchmark for single-factor passwords and the choice to omit character-class quotas. The demo’s substring checks are teaching aids, not a NIST blocklist implementation. The dark instrument-style readout, presets, copy and implementation are original.
