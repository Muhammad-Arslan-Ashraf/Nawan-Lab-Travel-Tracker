import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

// ── Helpers ───────────────────────────────────────────────────────────
const formatDate = (dateStr) => {
  if (!dateStr) return "";
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

const getMonthLabel = (monthStr) => {
  if (!monthStr) return "All Records";
  const [year, month] = monthStr.split("-");
  const d = new Date(year, parseInt(month) - 1);
  return d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
};

export const generatePDF = (
  entries,
  totalKm,
  selectedMonth,
  repName = "",
  areaName = "",
  areaAdmin = "",
) => {
  // Guard: nothing to export
  if (!entries || entries.length === 0) return;

  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 18;

  // ── HEADER BACKGROUND ──────────────────────────────────────────────
  doc.setFillColor(7, 89, 133);
  doc.rect(0, 0, pageWidth, 48, "F");

  // Accent stripe
  doc.setFillColor(14, 165, 233);
  doc.rect(0, 45, pageWidth, 3, "F");

  // Title
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(19);
  doc.setFont("helvetica", "bold");
  doc.text("Nawan-Lab Travel Tracker ", margin, 18);

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(186, 230, 253);
  doc.text("Monthly Distance Report — Field Sales Team", margin, 26);

  // Period badge
  doc.setFillColor(14, 165, 233);
  doc.roundedRect(pageWidth - margin - 42, 10, 42, 11, 2, 2, "F");
  doc.setFontSize(8);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(255, 255, 255);
  doc.text(
    getMonthLabel(selectedMonth).toUpperCase(),
    pageWidth - margin - 21,
    17,
    { align: "center" },
  );

  // ── INFO BOX ────────────────────────────────────────────────────────
  // 6 fields: Rep Name, Area Name, Area Admin, Period, Date, Total Entries
  doc.setFillColor(241, 245, 249);
  doc.roundedRect(margin, 55, pageWidth - margin * 2, 38, 4, 4, "F");
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, 55, pageWidth - margin * 2, 38, 4, 4, "S");

  const col1x = margin + 8;
  const col2x = pageWidth / 2 + 4;

  // Row 1 — labels
  doc.setFontSize(7.5);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(100, 116, 139);
  doc.text("SALES REPRESENTATIVE", col1x, 64);
  doc.text("AREA NAME", col2x, 64);

  // Row 1 — values
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text(repName || "—", col1x, 69.5);
  doc.text(areaName || "—", col2x, 69.5);

  // Row 2 — labels
  doc.setFontSize(7.5);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(100, 116, 139);
  doc.text("AREA ADMIN", col1x, 77);
  doc.text("REPORTING PERIOD", col2x, 77);

  // Row 2 — values
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(15, 23, 42);
  doc.text(areaAdmin || "—", col1x, 82.5);
  doc.text(getMonthLabel(selectedMonth), col2x, 82.5);

  // Generated on (small, bottom right of box)
  doc.setFontSize(7);
  doc.setTextColor(148, 163, 184);
  const genText = `Generated: ${new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}  ·  ${entries.length} records`;
  doc.text(genText, pageWidth - margin - 8, 89, { align: "right" });

  // ── TABLE ──────────────────────────────────────────────────────────
  const tableRows = entries.map((entry, i) => [
    (i + 1).toString(),
    entry.from || "—",
    entry.to || "—",
    `${parseFloat(entry.distance).toFixed(1)} km`,
    formatDate(entry.date),
  ]);

  autoTable(doc, {
    startY: 100,
    head: [["#", "FROM", "TO", "DISTANCE", "DATE"]],
    body: tableRows,
    theme: "grid",
    margin: { left: margin, right: margin },
    headStyles: {
      fillColor: [7, 89, 133],
      textColor: [255, 255, 255],
      fontStyle: "bold",
      fontSize: 8.5,
      cellPadding: 5,
    },
    bodyStyles: {
      fontSize: 8.5,
      cellPadding: 4,
      textColor: [30, 41, 59],
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252],
    },
    columnStyles: {
      0: { cellWidth: 10, halign: "center", textColor: [148, 163, 184] },
      1: { cellWidth: "auto" },
      2: { cellWidth: "auto" },
      3: {
        cellWidth: 28,
        halign: "center",
        fontStyle: "bold",
        textColor: [3, 105, 161],
      },
      4: { cellWidth: 30, halign: "center" },
    },
    // Footer on every page
    didDrawPage: () => {
      doc.setFillColor(248, 250, 252);
      doc.rect(0, pageHeight - 11, pageWidth, 11, "F");
      doc.setFontSize(7);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(148, 163, 184);
      doc.text(
        "NAWAN-LAB TRAVEL TRACKER — Confidential",
        margin,
        pageHeight - 4,
      );
      doc.text(
        `Page ${doc.internal.getCurrentPageInfo().pageNumber}`,
        pageWidth - margin,
        pageHeight - 4,
        { align: "right" },
      );
    },
  });

  // ── TOTAL DISTANCE BOX ─────────────────────────────────────────────
  const finalY = doc.lastAutoTable.finalY;
  const summaryY = finalY + 8;
  const needsPage = summaryY + 26 > pageHeight - 16;

  if (needsPage) doc.addPage();
  const sy = needsPage ? 20 : summaryY;

  // Dark box
  doc.setFillColor(7, 89, 133);
  doc.roundedRect(margin, sy, pageWidth - margin * 2, 22, 4, 4, "F");

  // Left accent bar
  doc.setFillColor(14, 165, 233);
  doc.roundedRect(margin, sy, 5, 22, 2, 2, "F");

  // Label
  doc.setTextColor(186, 230, 253);
  doc.setFontSize(8.5);
  doc.setFont("helvetica", "bold");
  doc.text("TOTAL DISTANCE TRAVELLED", margin + 12, sy + 8);

  // Value
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(15);
  doc.text(`${parseFloat(totalKm).toFixed(2)} KM`, margin + 12, sy + 17);

  // Right note
  doc.setFontSize(7.5);
  doc.setFont("helvetica", "italic");
  doc.setTextColor(186, 230, 253);
  doc.text(
    "For official reimbursement use only",
    pageWidth - margin - 6,
    sy + 13,
    { align: "right" },
  );

  // Signatures row
  const sigY = sy + 34;
  if (sigY + 20 < pageHeight - 16) {
    doc.setTextColor(100, 116, 139);
    doc.setFontSize(7.5);
    doc.setFont("helvetica", "normal");

    // Rep signature
    doc.setDrawColor(203, 213, 225);
    doc.line(margin, sigY + 10, margin + 55, sigY + 10);
    doc.text("Sales Representative Signature", margin, sigY + 15);

    // Admin signature
    doc.line(pageWidth - margin - 55, sigY + 10, pageWidth - margin, sigY + 10);
    doc.text("Area Admin Signature", pageWidth - margin - 55, sigY + 15);
  }

  // ── SAVE FILE ──────────────────────────────────────────────────────
  const safeName = (repName || "Rep").replace(/\s+/g, "_");
  const safeArea = (areaName || "Area").replace(/\s+/g, "_");
  const period = selectedMonth || "All";
  doc.save(`TravelReport_${safeName}_${safeArea}_${period}.pdf`);
};
