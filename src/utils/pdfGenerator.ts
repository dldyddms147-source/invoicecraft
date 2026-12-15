import { jsPDF } from 'jspdf';
import { InvoiceData } from '../types/invoice';
import { calculateTotals, formatDisplayDate, formatMoney } from './calculations';

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return [79, 70, 229];
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return [
    Number.isNaN(r) ? 79 : r,
    Number.isNaN(g) ? 70 : g,
    Number.isNaN(b) ? 229 : b,
  ];
}

function tintRgb([r, g, b]: [number, number, number], factor = 0.9): [number, number, number] {
  return [
    Math.round(r + (255 - r) * factor),
    Math.round(g + (255 - g) * factor),
    Math.round(b + (255 - b) * factor),
  ];
}

function loadImageDimensions(dataUrl: string): Promise<{ width: number; height: number; format: 'PNG' | 'JPEG' }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const format = dataUrl.includes('image/png') ? 'PNG' : 'JPEG';
      resolve({ width: img.naturalWidth || 200, height: img.naturalHeight || 80, format });
    };
    img.onerror = reject;
    img.src = dataUrl;
  });
}

/**
 * Strips non-Latin1 characters unsupported by jsPDF's built-in Helvetica font
 * while keeping standard printable ASCII and Latin-1 punctuation clean.
 */
function safePdfText(input: string): string {
  return (input || '')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2022|\u00B7/g, ' - ')
    .replace(/\u20AC/g, 'EUR ')
    .replace(/\u00A3/g, 'GBP ')
    .replace(/\u00A5/g, 'JPY ')
    .replace(/\u20A9/g, 'KRW ')
    .replace(/\u20B9/g, 'INR ');
}

export async function generateInvoicePdf(invoice: InvoiceData): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;
  const accentRgb = hexToRgb(invoice.accentColor || '#4F46E5');
  const softAccentRgb = tintRgb(accentRgb, 0.91);
  const slate900: [number, number, number] = [15, 23, 42];
  const slate600: [number, number, number] = [71, 85, 105];
  const slate400: [number, number, number] = [148, 163, 184];
  const borderGray: [number, number, number] = [226, 232, 240];

  const totals = calculateTotals(invoice);
  const money = (v: number) => formatMoney(v, invoice.currency, true);

  const isModern = invoice.template === 'modern';
  const isClassic = invoice.template === 'classic';
  const isMinimal = invoice.template === 'minimal';

  // Top bar for Modern template
  if (isModern) {
    doc.setFillColor(...accentRgb);
    doc.rect(0, 0, pageWidth, 4, 'F');
  }

  let y = isModern ? 18 : 16;

  // Classic header backdrop
  if (isClassic) {
    doc.setFillColor(248, 250, 252);
    doc.rect(0, 0, pageWidth, 56, 'F');
  }

  // Left: Logo + Sender info
  let leftY = y;
  if (invoice.logoDataUrl) {
    try {
      const { width, height, format } = await loadImageDimensions(invoice.logoDataUrl);
      const maxW = 42;
      const maxH = 16;
      const ratio = Math.min(maxW / width, maxH / height);
      const drawW = width * ratio;
      const drawH = height * ratio;
      doc.addImage(invoice.logoDataUrl, format, margin, leftY, drawW, drawH);
      leftY += drawH + 4;
    } catch {
      // Skip logo if unreadable
    }
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(...slate900);
  doc.text(safePdfText(invoice.from.name || 'Your Business Name'), margin, leftY + 4);
  leftY += 8.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...slate600);
  if (invoice.from.email) {
    doc.text(safePdfText(invoice.from.email), margin, leftY);
    leftY += 4.5;
  }
  if (invoice.from.address) {
    const addrLines = doc.splitTextToSize(safePdfText(invoice.from.address), 88);
    doc.text(addrLines, margin, leftY);
    leftY += addrLines.length * 4.2 + 1;
  }
  if (invoice.from.taxId) {
    doc.setFontSize(8.5);
    doc.text(safePdfText(`Tax ID: ${invoice.from.taxId}`), margin, leftY);
    leftY += 4.5;
  }

  // Right: Document Title + Invoice # + Balance Callout
  let rightY = y + 6;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  if (isModern) {
    doc.setTextColor(...accentRgb);
  } else {
    doc.setTextColor(...slate900);
  }
  doc.text(safePdfText(invoice.documentType), pageWidth - margin, rightY, { align: 'right' });
  rightY += 6.5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...slate600);
  doc.text(safePdfText(`# ${invoice.invoiceNumber || 'INV-001'}`), pageWidth - margin, rightY, {
    align: 'right',
  });
  rightY += 6;

  if (isModern) {
    const boxW = 54;
    const boxH = 14.5;
    const boxX = pageWidth - margin - boxW;
    doc.setFillColor(...softAccentRgb);
    doc.roundedRect(boxX, rightY, boxW, boxH, 2, 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...slate600);
    doc.text(
      invoice.documentType === 'RECEIPT' ? 'TOTAL PAID' : 'BALANCE DUE',
      pageWidth - margin - 3,
      rightY + 4.8,
      { align: 'right' }
    );
    doc.setFontSize(12);
    doc.setTextColor(...accentRgb);
    doc.text(
      money(invoice.documentType === 'RECEIPT' ? totals.total : totals.balanceDue),
      pageWidth - margin - 3,
      rightY + 11.2,
      { align: 'right' }
    );
    rightY += boxH + 4;
  }

  y = Math.max(leftY, rightY) + 6;

  if (isClassic) {
    doc.setDrawColor(...slate900);
    doc.setLineWidth(0.6);
    doc.line(margin, y - 2, pageWidth - margin, y - 2);
    y += 5;
  } else if (isMinimal) {
    doc.setDrawColor(...borderGray);
    doc.setLineWidth(0.3);
    doc.line(margin, y - 2, pageWidth - margin, y - 2);
    y += 5;
  }

  // Bill To & Dates Row
  const billStartY = y;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...(isClassic ? slate600 : accentRgb));
  doc.text('BILL TO', margin, y);
  y += 5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...slate900);
  doc.text(safePdfText(invoice.to.name || 'Client Name'), margin, y);
  y += 4.8;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...slate600);
  if (invoice.to.email) {
    doc.text(safePdfText(invoice.to.email), margin, y);
    y += 4.4;
  }
  if (invoice.to.address) {
    const clientAddr = doc.splitTextToSize(safePdfText(invoice.to.address), 88);
    doc.text(clientAddr, margin, y);
    y += clientAddr.length * 4.2 + 1;
  }
  if (invoice.to.taxId) {
    doc.setFontSize(8.5);
    doc.text(safePdfText(`Tax ID: ${invoice.to.taxId}`), margin, y);
    y += 4.4;
  }

  // Dates block on right
  let metaY = billStartY + 1;
  const metaLabelX = pageWidth - margin - 58;
  const metaValueX = pageWidth - margin;

  const metaRows: [string, string][] = [
    ['Issue Date', formatDisplayDate(invoice.issueDate)],
    ['Due Date', formatDisplayDate(invoice.dueDate)],
  ];
  if (invoice.poNumber) metaRows.push(['PO Number', safePdfText(invoice.poNumber)]);
  metaRows.push(['Currency', invoice.currency]);

  metaRows.forEach(([label, val]) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(...slate600);
    doc.text(label, metaLabelX, metaY);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...slate900);
    doc.text(val, metaValueX, metaY, { align: 'right' });
    metaY += 5.4;
  });

  y = Math.max(y, metaY) + 8;

  // Table column positions
  const colDescX = margin + 3;
  const colQtyX = pageWidth - margin - 62;
  const colRateX = pageWidth - margin - 34;
  const colAmtX = pageWidth - margin - 3;
  const descMaxW = colQtyX - colDescX - 10;

  const drawTableHeader = (topY: number): number => {
    const headerH = 8.5;
    if (isModern) {
      doc.setFillColor(...accentRgb);
      doc.roundedRect(margin, topY, contentWidth, headerH, 1.5, 1.5, 'F');
      doc.setTextColor(255, 255, 255);
    } else if (isClassic) {
      doc.setFillColor(241, 245, 249);
      doc.rect(margin, topY, contentWidth, headerH, 'F');
      doc.setDrawColor(...slate900);
      doc.setLineWidth(0.5);
      doc.line(margin, topY, pageWidth - margin, topY);
      doc.line(margin, topY + headerH, pageWidth - margin, topY + headerH);
      doc.setTextColor(...slate900);
    } else {
      doc.setDrawColor(...slate400);
      doc.setLineWidth(0.35);
      doc.line(margin, topY + headerH, pageWidth - margin, topY + headerH);
      doc.setTextColor(...slate600);
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    const textY = topY + 5.7;
    doc.text('Description', colDescX, textY);
    doc.text('Qty', colQtyX, textY, { align: 'right' });
    doc.text('Rate', colRateX, textY, { align: 'right' });
    doc.text('Amount', colAmtX, textY, { align: 'right' });
    return topY + headerH + 2;
  };

  y = drawTableHeader(y);

  // Table Rows with automatic pagination
  invoice.items.forEach((item, index) => {
    const titleLines = doc.splitTextToSize(
      safePdfText(item.description || 'Line item'),
      descMaxW
    );
    const detailLines = item.details
      ? doc.splitTextToSize(safePdfText(item.details), descMaxW)
      : [];

    const rowHeight = Math.max(
      9,
      titleLines.length * 4.4 + (detailLines.length > 0 ? detailLines.length * 3.8 + 1.5 : 0) + 4.5
    );

    if (y + rowHeight > pageHeight - 30) {
      doc.addPage();
      y = 18;
      y = drawTableHeader(y);
    }

    if (isClassic && index % 2 === 1) {
      doc.setFillColor(248, 250, 252);
      doc.rect(margin, y - 1, contentWidth, rowHeight, 'F');
    }

    const rowTextY = y + 4.2;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(...slate900);
    doc.text(titleLines, colDescX, rowTextY);

    if (detailLines.length > 0) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(...slate600);
      doc.text(detailLines, colDescX, rowTextY + titleLines.length * 4.4 + 0.5);
    }

    const lineAmount = Math.max(0, item.quantity || 0) * Math.max(0, item.rate || 0);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...slate600);
    doc.text(String(item.quantity), colQtyX, rowTextY, { align: 'right' });
    doc.text(money(item.rate), colRateX, rowTextY, { align: 'right' });
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...slate900);
    doc.text(money(lineAmount), colAmtX, rowTextY, { align: 'right' });

    y += rowHeight;
    doc.setDrawColor(...borderGray);
    doc.setLineWidth(0.2);
    doc.line(margin, y - 0.5, pageWidth - margin, y - 0.5);
  });

  // Totals Block
  if (y + 55 > pageHeight - 16) {
    doc.addPage();
    y = 20;
  }

  y += 6;
  const sumLabelX = pageWidth - margin - 68;
  const sumValX = pageWidth - margin - 2;

  const drawSummaryRow = (
    label: string,
    val: string,
    bold = false,
    color: [number, number, number] = slate900
  ) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    doc.setFontSize(bold ? 10.5 : 9);
    doc.setTextColor(...(bold ? slate900 : slate600));
    doc.text(safePdfText(label), sumLabelX, y);
    doc.setTextColor(...color);
    doc.text(val, sumValX, y, { align: 'right' });
    y += bold ? 6.5 : 5.4;
  };

  drawSummaryRow('Subtotal', money(totals.subtotal));

  if (totals.discountAmount > 0) {
    const discLabel =
      invoice.discountType === 'percent'
        ? `Discount (${invoice.discountValue}%)`
        : 'Discount';
    drawSummaryRow(discLabel, `-${money(totals.discountAmount)}`, false, [5, 150, 105]);
  }

  if (invoice.taxRate > 0) {
    drawSummaryRow(
      `${invoice.taxLabel || 'Tax'} (${invoice.taxRate}%)`,
      money(totals.taxAmount)
    );
  }

  if (totals.shippingAmount > 0) {
    drawSummaryRow('Shipping / Fee', money(totals.shippingAmount));
  }

  doc.setDrawColor(...borderGray);
  doc.setLineWidth(0.35);
  doc.line(sumLabelX, y - 2, pageWidth - margin, y - 2);
  y += 3;

  drawSummaryRow('Total', money(totals.total), true);

  if (totals.amountPaid > 0) {
    drawSummaryRow('Amount Paid', `-${money(totals.amountPaid)}`);
  }

  // Highlighted Balance Due Bar
  const barW = 72;
  const barX = pageWidth - margin - barW;
  const barH = 9.5;
  if (isClassic) {
    doc.setFillColor(...slate900);
  } else if (isMinimal) {
    doc.setFillColor(241, 245, 249);
  } else {
    doc.setFillColor(...softAccentRgb);
  }
  doc.roundedRect(barX, y - 1, barW, barH, 1.8, 1.8, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  const barTextColor: [number, number, number] = isClassic
    ? [255, 255, 255]
    : isMinimal
    ? slate900
    : accentRgb;
  doc.setTextColor(...barTextColor);
  doc.text(
    invoice.documentType === 'RECEIPT' ? 'Total Paid' : 'Balance Due',
    barX + 3.5,
    y + 5.2
  );
  doc.text(money(totals.balanceDue), pageWidth - margin - 3.5, y + 5.2, { align: 'right' });

  y += barH + 12;

  // Footer: Payment Instructions & Notes
  if (invoice.paymentInstructions || invoice.notes) {
    if (y + 32 > pageHeight - 14) {
      doc.addPage();
      y = 22;
    }

    doc.setDrawColor(...borderGray);
    doc.setLineWidth(0.3);
    doc.line(margin, y, pageWidth - margin, y);
    y += 7;

    const colW = invoice.paymentInstructions && invoice.notes ? (contentWidth - 10) / 2 : contentWidth;
    let footerBottomY = y;

    if (invoice.paymentInstructions) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(...(isClassic ? slate600 : accentRgb));
      doc.text('PAYMENT INSTRUCTIONS', margin, y);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(...slate600);
      const lines = doc.splitTextToSize(safePdfText(invoice.paymentInstructions), colW);
      doc.text(lines, margin, y + 5);
      footerBottomY = Math.max(footerBottomY, y + 5 + lines.length * 4);
    }

    if (invoice.notes) {
      const notesX = invoice.paymentInstructions ? margin + colW + 10 : margin;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(...(isClassic ? slate600 : accentRgb));
      doc.text('NOTES & TERMS', notesX, y);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(...slate600);
      const lines = doc.splitTextToSize(safePdfText(invoice.notes), colW);
      doc.text(lines, notesX, y + 5);
      footerBottomY = Math.max(footerBottomY, y + 5 + lines.length * 4);
    }
  }

  // Trigger download
  const safeNum = (invoice.invoiceNumber || 'invoice').replace(/[^a-zA-Z0-9-_]/g, '_');
  const docPrefix = invoice.documentType.toLowerCase();
  doc.save(`${docPrefix}-${safeNum}.pdf`);
}
