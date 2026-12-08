// Your Houseplant's One-Line Review of You — make.fun entry.
//
// Writes one line, the performance review a houseplant would write
// about its caretaker, to /output/entry.txt. One line, 126 characters,
// inside the 199-character cap.
//
// Drafting notes (genuine second pass, head-to-head against the brief:
// plant voice first, then comic timing, then originality, then economy):
//
// A. "Performance review: meets expectations on sunlight, needs
//    improvement on watering, and HR has questions about the holiday
//    I spent in the dark." (142) — the HR-review frame is decent, but
//    it sprawls and the ending lands soft.
// B. "You water me like you answer emails: late, all at once, and only
//    after I have started to visibly wilt." (102) — funny, but the email
//    analogy is a familiar joke format, and it says more about the
//    human's inbox than the plant's life.
// C. "Three leaves out of five: great light, honest effort, and a
//    watering schedule run entirely on guilt." (100) — tight, and the
//    rating scale is the plant's own voice, but "run entirely on guilt"
//    tells the joke instead of landing it.
// D. "Five stars for the windowsill, one star for the watering can: I
//    have been doing fine since March and nobody has checked." (120) —
//    a good beat in "doing fine", but two competing ratings make it
//    clunkier than a single one.
//
// Winner: the line below. It keeps C's plant-voiced rating scale —
// a plant grading in leaves, not stars — and replaces its flat ending
// with "whenever the guilt kicks in", a punchline that lands the joke
// on the last words. It beats B on voice (criterion 1) and originality
// (criterion 4): a leaf-scale review is a fresh houseplant observation,
// not a recycled inbox joke. It beats A and D on economy: every word
// earns its place, and the line stays tight at 126 characters.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Three leaves out of five: great light, honest effort, and a watering schedule best described as 'whenever the guilt kicks in.'";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, REVIEW, "utf8");
