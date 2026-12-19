// Log redactor: keys first, then emails, then cards, byte-preserving.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const KEYS = /(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
const EMAILS = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const CARDS = /\b(?:\d{4}[- ]?){3}\d{4}\b/g;

const name = readdirSync("/input")[0];
const raw = readFileSync(join("/input", name), "latin1");
let clean = raw.replace(KEYS, "[KEY]");
clean = clean.replace(EMAILS, "[EMAIL]");
clean = clean.replace(CARDS, "[CARD]");
mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", name.replace(/\.[^.]*$/, ".out")), clean, "latin1");
