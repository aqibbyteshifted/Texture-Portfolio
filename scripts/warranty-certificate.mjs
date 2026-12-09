#!/usr/bin/env node
/**
 * Makes a branded Warranty Certificate PDF for a finished project. Run it yourself at handover (after the final
 * payment) and send the PDF to the customer. It is a script, not a website page, so nobody else can print one.
 *
 *   node --import ./scripts/register-alias.mjs scripts/warranty-certificate.mjs \
 *     --name "Customer Name" --ref ZC-2026-0001 --finish rockwall-aggregates \
 *     --area 3500 --address "House 12, Street 4, DHA Phase 2, Islamabad" --date 2026-12-20
 *
 * --finish is a finish slug (see src/data/textures.ts). --date is the handover date (default: today).
 * The PDF is saved in the "certificates" folder, which is kept out of git because it holds customer details.
 */
import fs from "node:fs";
import path from "node:path";
import { jsPDF } from "jspdf";

const root = path.resolve(import.meta.dirname, "..");
const args = Object.fromEntries(process.argv.slice(2).reduce((acc, a, i, all) => (a.startsWith("--") ? [...acc, [a.slice(2), all[i + 1]]] : acc), []));
const need = ["name", "ref", "finish", "area", "address"].filter((k) => !args[k]);
if (need.length) {
  console.error(`Missing: ${need.map((k) => "--" + k).join(", ")}\nSee the comment at the top of this file for an example.`);
  process.exit(1);
}

const { getTexture } = await import("../src/data/textures.ts");
const { site } = await import("../src/data/site.ts");
const { warrantyOf, LIFETIME } = await import("../src/lib/rates.ts");
const texture = getTexture(args.finish);
if (!texture) {
  console.error(`Unknown finish "${args.finish}".`);
  process.exit(1);
}

const years = warrantyOf(texture);
const start = args.date ? new Date(args.date) : new Date();
if (Number.isNaN(start.getTime())) {
  console.error(`Bad --date "${args.date}". Use YYYY-MM-DD.`);
  process.exit(1);
}
const fmt = (d) => d.toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" });
const end = new Date(start);
end.setFullYear(end.getFullYear() + (years === LIFETIME ? 0 : years));
const period = years === LIFETIME ? "Lifetime" : `${years} years`;

const GOLD = [154, 116, 31], INK = [31, 31, 31], MUTED = [120, 113, 108];
const doc = new jsPDF({ unit: "pt", format: "a4" });
const W = doc.internal.pageSize.getWidth(), M = 52;

doc.setFillColor(...GOLD);
doc.rect(0, 0, W, 96, "F");
let tx = M;
const logoPath = path.join(root, "public/images/logo.jpg");
if (fs.existsSync(logoPath)) {
  doc.setFillColor(255, 255, 255);
  doc.circle(M + 32, 48, 35, "F");
  doc.addImage(fs.readFileSync(logoPath).toString("base64"), "JPEG", M + 2, 18, 60, 60);
  tx = M + 82;
}
doc.setTextColor(255, 255, 255).setFont("helvetica", "bold").setFontSize(22).text("ZAIN & CO", tx, 52);
doc.setFont("helvetica", "normal").setFontSize(10).text("Architectural Finishes", tx, 70);

doc.setTextColor(...INK).setFont("helvetica", "bold").setFontSize(26).text("Warranty Certificate", W / 2, 160, { align: "center" });
doc.setDrawColor(...GOLD).setLineWidth(1.5).line(W / 2 - 60, 174, W / 2 + 60, 174);
doc.setFont("helvetica", "normal").setFontSize(11).setTextColor(...MUTED).text("This certifies that the finish below is covered by the written warranty of Zain & Co.", W / 2, 200, { align: "center" });

const rows = [
  ["Issued to", args.name],
  ["Project address", args.address],
  ["Finish", texture.name],
  ["Area finished", `${Number(args.area).toLocaleString("en-PK")} sq ft`],
  ["Handover date", fmt(start)],
  ["Warranty period", period],
  ["Valid until", years === LIFETIME ? "Lifetime of the finished surface" : fmt(end)],
  ["Reference", args.ref],
];
let y = 236;
for (const [k, v] of rows) {
  doc.setFont("helvetica", "bold").setFontSize(9).setTextColor(...MUTED).text(k.toUpperCase(), M, y);
  doc.setFont("helvetica", "bold").setFontSize(12).setTextColor(...INK);
  const lines = doc.splitTextToSize(String(v), W - M * 2 - 150);
  doc.text(lines, M + 150, y);
  y += Math.max(26, lines.length * 15 + 10);
  doc.setDrawColor(230, 225, 220).setLineWidth(0.5).line(M, y - 14, W - M, y - 14);
}

y += 10;
const block = (title, items) => {
  doc.setFont("helvetica", "bold").setFontSize(11).setTextColor(...GOLD).text(title, M, y);
  y += 16;
  doc.setFont("helvetica", "normal").setFontSize(9.5).setTextColor(...INK);
  for (const item of items) {
    const lines = doc.splitTextToSize(item, W - M * 2 - 14);
    doc.text("-", M, y);
    doc.text(lines, M + 14, y);
    y += lines.length * 12.5 + 3;
  }
  y += 8;
};
block("What is covered", ["Delamination, flaking, hollow spots and UV colour fading caused by workmanship or material fault."]);
block("What is not covered", [
  "Damage from structural movement, or leaks and seepage from outside the finished layer.",
  "Impact or vandalism, harsh chemicals or pressure washing.",
  "Repainting or alterations by others, and normal weathering of natural-look finishes.",
]);
block("How to claim", [`Use the form on our website Warranty page, or contact the office with photos. We aim to inspect within 48 hours in Rawalpindi and Islamabad. Phone ${site.phone}, email ${site.email}.`]);

const sy = Math.max(y + 24, 690);
doc.setDrawColor(...INK).setLineWidth(0.6).line(M, sy, M + 170, sy);
doc.setFont("helvetica", "bold").setFontSize(10).setTextColor(...INK).text(site.ceo, M, sy + 15);
doc.setFont("helvetica", "normal").setFontSize(9).setTextColor(...MUTED).text("CEO & Owner, Zain & Co", M, sy + 28);
doc.setFontSize(8).text(`${site.address}   |   ${site.url.replace(/^https?:\/\//, "")}`, W / 2, 810, { align: "center" });

const dir = path.join(root, "certificates");
fs.mkdirSync(dir, { recursive: true });
const file = path.join(dir, `${args.ref.replace(/[^\w-]/g, "_")}.pdf`);
fs.writeFileSync(file, Buffer.from(doc.output("arraybuffer")));
console.log(`Saved ${file}`);
