# Form Relay

A local hackathon prototype for preparing a source-grounded form note and questions for a trusted helper. Working track: Open Initiative.

## Scope
Synthetic answers only. This is not an official form, legal advice, an eligibility decision, a signature or a submission. It covers three curated fields from the Delhi WCD self-declaration, not the full document. Verify wording and facts with the office and a trusted person.

Curated questions are available in Hindi, English and Punjabi. The demo preserves names and numbers as entered, leaves unknowns unresolved, and lets the user review and copy a preparation note. Optional machine translations must be checked. The helper handoff is a manual copy, not a shared workflow.

For a synthetic form PDF, open "Bring a form PDF" and choose a file (up to 10 MB and 20 pages). PDF.js extracts available text locally; compare it with the original. Add questions from exact passages, or use "Suggest likely labels" as a starting point. Suggestions are simple text patterns, not a complete or verified field detector: edit question wording, remove irrelevant items and add missing ones before starting. For scanned pages or passages that do not match extracted text, open the original, transcribe the passage and explicitly attest that you checked it. Such passages are marked as manual transcription, not machine-verified; no OCR is performed. Imported questions stay in their authored/source language; the selector does not translate them. Voice and translation buttons send selected data to Sarvam when used.

## Local setup
Requires a recent Node.js runtime. From the project folder run `npm ci` to install the pinned PDF.js dependency.
1. Copy `.env.example` to `.env` and add `SARVAM_API_KEY` locally. Never commit or share `.env`; it is plaintext and is ignored by Git.
2. From the project folder run `npm start` (or `node server.js`).
3. Open `http://127.0.0.1:4317` in a browser. Use synthetic data only. Stop the server with Ctrl-C.

The local server binds to loopback, serves the page and whitelisted client assets, and proxies the three Sarvam endpoints. Voice or translation sends the selected audio or text to Sarvam. Use synthetic data only. Microphone and network access are required for voice. The server is a development prototype, not a production deployment or a security guarantee.

Drafts stay in memory and are not saved by the page. The browser may warn before leaving a draft, but this is best-effort and does not preserve it. Copy the preparation note before leaving if you need it.

## Try the PDF walkthrough

1. Start the local server as above. Expand “Bring a form PDF” and choose `examples/synthetic-form.pdf` (a fictional form with no personal data).
2. Open the selected PDF to compare it. Choose “Suggest likely labels”, then review, edit or remove suggestions. These are text patterns, not verified field detection.
3. Start guided questions. Enter `Test Person` for the name, mark income unknown and leave the phone unknown. Review the answers and their page and passage references. Nothing is submitted.
4. Voice and translation are optional and send selected audio or text to Sarvam. Use synthetic inputs, check all outputs and choose a speech language matching the imported question.

See [DEMO.md](DEMO.md) for a synthetic recording runbook.

## Structure
- `public/index.html` — interface and styles
- `public/app.js` — curated questions and client flow
- `server.js` — loopback-only static server and Sarvam proxy
- `.env.example` — empty configuration template
- `.gitignore` — excludes local credentials
- `package.json` — start script

## Status and next steps
Text walkthroughs and the source link were exercised locally with synthetic answers. User-initiated Hindi Sarvam TTS and STT smoke tests returned audio and a transcript; one synthetic English-to-Hindi translation returned a plausible result. These are limited tests, not evidence of general accuracy; verify all outputs. A synthetic text PDF was extracted locally. Two user-authored questions and, separately, two pattern-suggested labels were walked through to review, including an unknown answer. Three labels were suggested on that fixture; duplicate suggestion and removal were checked. Extraction may omit or reorder content. The scanned official source was also tested with a manually transcribed passage and a synthetic answer; the UI marked that passage as not machine-verified. Compare every passage and question with the original. OCR, reliable automated field detection, automatic imported-question translation and shared helper review are not implemented. Starting an imported walkthrough replaces the current draft; reload to return to the curated demo. Validate with users and domain experts before any real use.

Source: Delhi WCD self-declaration for women in distress: https://wcd.delhi.gov.in/sites/default/files/WCD/generic_multiple_files/selfdeclartionwomenindistress_1.pdf