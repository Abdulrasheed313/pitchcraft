// src/utils/pdfExport.js
import jsPDF from "jspdf";

export function saveAsPDF(pitch) {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const left = 40;
  let y = 60;
  doc.setFontSize(20);
  doc.text(pitch.name || "PitchCraft", left, y);
  doc.setFontSize(12);
  y += 30;
  doc.text(pitch.tagline || "", left, y);
  y += 30;
  doc.setFontSize(14);
  doc.text("Pitch", left, y);
  y += 18;
  doc.setFontSize(11);
  doc.text(doc.splitTextToSize(pitch.pitch || "", 500), left, y);
  y += 90;
  doc.text("Problem", left, y);
  y += 18;
  doc.text(doc.splitTextToSize(pitch.problem || "", 500), left, y);
  y += 90;
  doc.text("Solution", left, y);
  y += 18;
  doc.text(doc.splitTextToSize(pitch.solution || "", 500), left, y);
  doc.save((pitch.name || "pitch") + ".pdf");
}
