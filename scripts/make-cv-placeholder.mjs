/**
 * Generates public/cv.pdf as a clearly marked placeholder, so the
 * «دانلود رزومه» button never points at a dead link before the real file
 * exists. Replace public/cv.pdf with the real résumé and delete this script.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const target = resolve(here, "../public/cv.pdf");

const lines = [
  { size: 20, y: 760, text: "PLACEHOLDER FILE" },
  { size: 12, y: 730, text: "This is not a resume." },
  { size: 11, y: 700, text: "Replace public/cv.pdf with the real one-page PDF." },
  { size: 11, y: 680, text: "The site links to /cv.pdf from the home page." },
];

const escape = (text) => text.replace(/([()\\])/g, "\\$1");

const stream = [
  "BT",
  "/F1 20 Tf",
  "60 800 Td",
  "(JR - PORTFOLIO) Tj",
  "ET",
  ...lines.flatMap((line) => [
    "BT",
    `/F1 ${line.size} Tf`,
    `60 ${line.y} Td`,
    `(${escape(line.text)}) Tj`,
    "ET",
  ]),
].join("\n");

const objects = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  `<< /Length ${Buffer.byteLength(stream, "latin1")} >>\nstream\n${stream}\nendstream`,
];

let pdf = "%PDF-1.4\n";
const offsets = [];

objects.forEach((body, index) => {
  offsets.push(Buffer.byteLength(pdf, "latin1"));
  pdf += `${index + 1} 0 obj\n${body}\nendobj\n`;
});

const xrefStart = Buffer.byteLength(pdf, "latin1");
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
offsets.forEach((offset) => {
  pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
});
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, Buffer.from(pdf, "latin1"));
console.log(`wrote ${target}`);
