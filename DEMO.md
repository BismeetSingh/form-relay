# Form Relay demo runbook

Use fictional inputs only. Start the local server using the README. Do not show `.env`, credentials or real answers in a recording. This is an illustrative prototype, not an official form, eligibility check, signature or submission.

## Suggested 90-second sequence

1. **The problem and source.** Show the curated question and its original form reference. Explain: “Form Relay helps prepare a source-grounded note and leaves uncertain answers unresolved.”
2. **A guided answer.** Enter `Test Person`, advance, mark remaining answers unknown, then open review. Show the original reference, unresolved item and manual helper note. Nothing is signed or submitted.
3. **Bring a PDF.** Open `examples/synthetic-form.pdf`. Compare the local extraction with “Open selected PDF”, suggest likely labels and review or edit them. Explain that the suggestions are text patterns, not a verified field detector.
4. **Walk and review.** Start the imported questions, enter a fictional name and leave another answer unknown. Show the page and passage beside the question and in review. Imported question wording remains in its source language.
5. **Voice and translation.** If the key and network are ready, use the controls with synthetic text or audio and check the output. These optional controls send selected data to Sarvam. Match the speech language to the imported question; translation is not automatic.

## Limits to state

Scanned or missing text can be transcribed and checked by the user; it is marked manual and not machine-verified. There is no OCR. Always compare wording and passages with the original. The helper handoff is a manual copy, not a shared workflow.
