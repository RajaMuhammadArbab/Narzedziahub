import type { PDFDocument, PDFFont, PDFPage } from 'pdf-lib';
import { formatPln } from './finance';
import { calculateInvoiceTotals, type InvoiceItemInput } from './invoice';

let regularFontCache: ArrayBuffer | null = null;
let boldFontCache: ArrayBuffer | null = null;

async function fetchFontBuffer(path: string, cached: ArrayBuffer | null): Promise<ArrayBuffer> {
  if (cached) return cached;
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Nie udało się wczytać czcionki PDF: ${path}`);
  }
  return response.arrayBuffer();
}

async function createPolishPdfDoc(): Promise<{
  pdfDoc: PDFDocument;
  regular: PDFFont;
  bold: PDFFont;
  rgb: typeof import('pdf-lib').rgb;
}> {
  const [{ PDFDocument: PdfDoc, rgb }, fontkitModule] = await Promise.all([
    import('pdf-lib'),
    import('@pdf-lib/fontkit'),
  ]);
  const fontkit = (fontkitModule.default ?? fontkitModule) as Parameters<
    PDFDocument['registerFontkit']
  >[0];

  const pdfDoc = await PdfDoc.create();
  pdfDoc.registerFontkit(fontkit);
  regularFontCache = await fetchFontBuffer('/fonts/Roboto-Regular.ttf', regularFontCache);
  boldFontCache = await fetchFontBuffer('/fonts/Roboto-Bold.ttf', boldFontCache);

  const regular = await pdfDoc.embedFont(regularFontCache);
  const bold = await pdfDoc.embedFont(boldFontCache);
  return { pdfDoc, regular, bold, rgb };
}

function wrapText(text: string, font: PDFFont, fontSize: number, maxWidth: number): string[] {
  const lines: string[] = [];
  const paragraphs = text.replace(/\r\n/g, '\n').split('\n');

  for (const para of paragraphs) {
    if (!para.trim()) {
      lines.push('');
      continue;
    }
    const words = para.split(' ');
    let currentLine = '';

    for (const word of words) {
      const candidate = currentLine ? `${currentLine} ${word}` : word;
      const width = font.widthOfTextAtSize(candidate, fontSize);
      if (width <= maxWidth) {
        currentLine = candidate;
      } else {
        if (currentLine) {
          lines.push(currentLine);
          currentLine = '';
        }
        // Łamanie bardzo długiego słowa, które nie mieści się w jednej linii
        if (font.widthOfTextAtSize(word, fontSize) > maxWidth) {
          let chunk = '';
          for (const ch of word) {
            if (font.widthOfTextAtSize(chunk + ch, fontSize) <= maxWidth) {
              chunk += ch;
            } else {
              if (chunk) lines.push(chunk);
              chunk = ch;
            }
          }
          currentLine = chunk;
        } else {
          currentLine = word;
        }
      }
    }
    if (currentLine) {
      lines.push(currentLine);
    }
  }
  return lines;
}

export function triggerPdfDownload(bytes: Uint8Array, filename: string) {
  const blob = new Blob([bytes.buffer as ArrayBuffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename.endsWith('.pdf') ? filename : `${filename}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Generuje czysty dokument tekstowy A4 (wypowiedzenia, wzory pism, oświadczenia).
 */
export async function generatePlainDocumentPdf(params: {
  title: string;
  body: string;
  footerNote?: string;
  filename: string;
}): Promise<void> {
  const { pdfDoc, regular, bold, rgb } = await createPolishPdfDoc();

  const pageWidth = 595.28;
  const pageHeight = 841.89;
  const margin = 52;
  const contentWidth = pageWidth - margin * 2;

  let page: PDFPage = pdfDoc.addPage([pageWidth, pageHeight]);
  let y = pageHeight - margin;

  // Tytuł dokumentu
  const titleLines = wrapText(params.title, bold, 15, contentWidth);
  for (const line of titleLines) {
    page.drawText(line, {
      x: margin,
      y,
      size: 15,
      font: bold,
      color: rgb(0.1, 0.12, 0.2),
    });
    y -= 21;
  }

  // Linia akcentująca
  page.drawLine({
    start: { x: margin, y: y + 6 },
    end: { x: pageWidth - margin, y: y + 6 },
    thickness: 1.5,
    color: rgb(0.31, 0.27, 0.9),
  });
  y -= 18;

  // Treść główna
  const bodyFontSize = 10.5;
  const lineHeight = 15.5;
  const bodyLines = wrapText(params.body, regular, bodyFontSize, contentWidth);

  for (const line of bodyLines) {
    if (y < margin + 36) {
      page = pdfDoc.addPage([pageWidth, pageHeight]);
      y = pageHeight - margin;
    }
    if (line !== '') {
      page.drawText(line, {
        x: margin,
        y,
        size: bodyFontSize,
        font: regular,
        color: rgb(0.15, 0.17, 0.22),
      });
    }
    y -= lineHeight;
  }

  if (params.footerNote) {
    const pages = pdfDoc.getPages();
    const lastPage = pages[pages.length - 1];
    lastPage.drawText(params.footerNote, {
      x: margin,
      y: 28,
      size: 8,
      font: regular,
      color: rgb(0.45, 0.48, 0.55),
    });
  }

  const pdfBytes = await pdfDoc.save();
  triggerPdfDownload(pdfBytes, params.filename);
}

export interface InvoicePdfInput {
  invoiceNumber: string;
  issueDate: string;
  saleDate: string;
  dueDate: string;
  place: string;
  paymentMethod: string;
  isVatExempt: boolean;
  vatExemptionReason: string;
  seller: {
    name: string;
    nip: string;
    address: string;
    bankAccount: string;
  };
  buyer: {
    name: string;
    nip: string;
    address: string;
  };
  items: InvoiceItemInput[];
  notes: string;
}

export async function generateInvoicePdf(data: InvoicePdfInput): Promise<void> {
  const { pdfDoc, regular, bold, rgb } = await createPolishPdfDoc();
  const totals = calculateInvoiceTotals(data.items, data.isVatExempt);

  const pageWidth = 595.28;
  const pageHeight = 841.89;
  const margin = 40;
  const contentWidth = pageWidth - margin * 2;

  let page = pdfDoc.addPage([pageWidth, pageHeight]);
  let y = pageHeight - 44;

  // Nagłówek faktury
  const docTitle = data.isVatExempt
    ? `FAKTURA nr ${data.invoiceNumber}`
    : `FAKTURA VAT nr ${data.invoiceNumber}`;
  page.drawText(docTitle, {
    x: margin,
    y,
    size: 17,
    font: bold,
    color: rgb(0.12, 0.14, 0.25),
  });

  const rightDates = [
    `Miejsce wystawienia: ${data.place || '-'}`,
    `Data wystawienia: ${data.issueDate || '-'}`,
    `Data sprzedaży: ${data.saleDate || '-'}`,
    `Termin płatności: ${data.dueDate || '-'}`,
  ];
  let dateY = y + 4;
  for (const dLine of rightDates) {
    const w = regular.widthOfTextAtSize(dLine, 8.5);
    page.drawText(dLine, {
      x: pageWidth - margin - w,
      y: dateY,
      size: 8.5,
      font: regular,
      color: rgb(0.3, 0.34, 0.42),
    });
    dateY -= 12;
  }

  y -= 52;
  page.drawLine({
    start: { x: margin, y },
    end: { x: pageWidth - margin, y },
    thickness: 1.5,
    color: rgb(0.31, 0.27, 0.9),
  });
  y -= 20;

  // Kolumny Sprzedawca / Nabywca
  const colWidth = (contentWidth - 20) / 2;
  const drawParty = (
    heading: string,
    party: { name: string; nip: string; address: string; bankAccount?: string },
    x: number,
    startY: number
  ): number => {
    let py = startY;
    page.drawText(heading, {
      x,
      y: py,
      size: 9,
      font: bold,
      color: rgb(0.31, 0.27, 0.9),
    });
    py -= 14;
    const lines = [
      ...wrapText(party.name || '-', bold, 10, colWidth),
      ...(party.nip ? [`NIP: ${party.nip}`] : []),
      ...wrapText(party.address || '-', regular, 9, colWidth),
      ...(party.bankAccount ? wrapText(`Nr konta: ${party.bankAccount}`, regular, 8.5, colWidth) : []),
    ];
    for (const l of lines) {
      if (l) {
        page.drawText(l, {
          x,
          y: py,
          size: 9,
          font: l.startsWith(party.name?.slice(0, 8) || '___') ? bold : regular,
          color: rgb(0.15, 0.17, 0.22),
        });
      }
      py -= 12.5;
    }
    return py;
  };

  const sellerEndY = drawParty('SPRZEDAWCA', data.seller, margin, y);
  const buyerEndY = drawParty('NABYWCA', data.buyer, margin + colWidth + 20, y);
  y = Math.min(sellerEndY, buyerEndY) - 16;

  // Nagłówek tabeli pozycji
  const cols = [
    { label: 'Lp.', x: margin + 4, width: 22, align: 'left' as const },
    { label: 'Nazwa towaru / usługi', x: margin + 28, width: 175, align: 'left' as const },
    { label: 'Ilość', x: margin + 206, width: 42, align: 'right' as const },
    { label: 'J.m.', x: margin + 252, width: 32, align: 'left' as const },
    { label: 'Cena netto', x: margin + 286, width: 62, align: 'right' as const },
    { label: 'VAT', x: margin + 352, width: 34, align: 'right' as const },
    { label: 'Wartość netto', x: margin + 390, width: 60, align: 'right' as const },
    { label: 'Wartość brutto', x: margin + 454, width: 60, align: 'right' as const },
  ];

  const drawTableHeader = () => {
    page.drawRectangle({
      x: margin,
      y: y - 5,
      width: contentWidth,
      height: 20,
      color: rgb(0.94, 0.95, 0.98),
    });
    for (const c of cols) {
      const txtWidth = bold.widthOfTextAtSize(c.label, 8);
      const drawX = c.align === 'right' ? c.x + c.width - txtWidth : c.x;
      page.drawText(c.label, {
        x: drawX,
        y: y + 1,
        size: 8,
        font: bold,
        color: rgb(0.2, 0.22, 0.3),
      });
    }
    y -= 20;
  };

  drawTableHeader();

  totals.items.forEach((item, idx) => {
    const nameLines = wrapText(item.name || 'Pozycja', regular, 8.5, cols[1].width - 4);
    const rowHeight = Math.max(18, nameLines.length * 11 + 6);

    if (y - rowHeight < 120) {
      page = pdfDoc.addPage([pageWidth, pageHeight]);
      y = pageHeight - 48;
      drawTableHeader();
    }

    const rowValues = [
      String(idx + 1),
      '',
      String(item.quantity),
      item.unit || 'szt.',
      formatPln(item.netPrice),
      data.isVatExempt ? 'zw.' : `${item.vatRate}%`,
      formatPln(item.netValue),
      formatPln(item.grossValue),
    ];

    nameLines.forEach((nl, nIdx) => {
      page.drawText(nl, {
        x: cols[1].x,
        y: y - nIdx * 11,
        size: 8.5,
        font: regular,
        color: rgb(0.15, 0.17, 0.22),
      });
    });

    cols.forEach((c, cIdx) => {
      if (cIdx === 1) return;
      const val = rowValues[cIdx];
      const w = regular.widthOfTextAtSize(val, 8.5);
      const drawX = c.align === 'right' ? c.x + c.width - w : c.x;
      page.drawText(val, {
        x: drawX,
        y,
        size: 8.5,
        font: regular,
        color: rgb(0.15, 0.17, 0.22),
      });
    });

    y -= rowHeight;
    page.drawLine({
      start: { x: margin, y: y + 8 },
      end: { x: pageWidth - margin, y: y + 8 },
      thickness: 0.5,
      color: rgb(0.87, 0.89, 0.93),
    });
  });

  y -= 14;
  if (y < 140) {
    page = pdfDoc.addPage([pageWidth, pageHeight]);
    y = pageHeight - 48;
  }

  // Podsumowanie VAT
  if (!data.isVatExempt && totals.vatBreakdown.length > 0) {
    page.drawText('Podsumowanie według stawek VAT:', {
      x: margin,
      y,
      size: 9,
      font: bold,
      color: rgb(0.2, 0.22, 0.3),
    });
    y -= 14;
    for (const row of totals.vatBreakdown) {
      const line = `Stawka ${row.vatRate}%: netto ${formatPln(row.netTotal)} zł | VAT ${formatPln(
        row.vatTotal
      )} zł | brutto ${formatPln(row.grossTotal)} zł`;
      page.drawText(line, {
        x: margin,
        y,
        size: 8.5,
        font: regular,
        color: rgb(0.25, 0.28, 0.35),
      });
      y -= 12;
    }
    y -= 6;
  }

  // Ramka Razem do zapłaty
  page.drawRectangle({
    x: pageWidth - margin - 230,
    y: y - 34,
    width: 230,
    height: 44,
    color: rgb(0.93, 0.94, 1),
    borderColor: rgb(0.31, 0.27, 0.9),
    borderWidth: 1,
  });
  page.drawText('RAZEM DO ZAPŁATY:', {
    x: pageWidth - margin - 218,
    y: y - 6,
    size: 9,
    font: bold,
    color: rgb(0.31, 0.27, 0.9),
  });
  page.drawText(`${formatPln(totals.totalGross)} PLN`, {
    x: pageWidth - margin - 218,
    y: y - 24,
    size: 14,
    font: bold,
    color: rgb(0.1, 0.12, 0.22),
  });

  // Płatność i uwagi po lewej
  page.drawText(`Forma płatności: ${data.paymentMethod || 'Przelew'}`, {
    x: margin,
    y: y - 8,
    size: 9,
    font: bold,
    color: rgb(0.18, 0.2, 0.26),
  });

  let infoY = y - 24;
  if (data.isVatExempt && data.vatExemptionReason) {
    const exLines = wrapText(`Podstawa zwolnienia z VAT: ${data.vatExemptionReason}`, regular, 8.5, 270);
    for (const l of exLines) {
      page.drawText(l, { x: margin, y: infoY, size: 8.5, font: regular, color: rgb(0.3, 0.34, 0.42) });
      infoY -= 11;
    }
  }
  if (data.notes) {
    const noteLines = wrapText(`Uwagi: ${data.notes}`, regular, 8.5, 270);
    for (const l of noteLines) {
      page.drawText(l, { x: margin, y: infoY, size: 8.5, font: regular, color: rgb(0.3, 0.34, 0.42) });
      infoY -= 11;
    }
  }

  // Podpisy na dole strony
  const sigY = 58;
  page.drawLine({
    start: { x: margin, y: sigY },
    end: { x: margin + 170, y: sigY },
    thickness: 0.7,
    color: rgb(0.6, 0.64, 0.7),
  });
  page.drawText('Podpis osoby upoważnionej do wystawienia', {
    x: margin,
    y: sigY - 12,
    size: 7.5,
    font: regular,
    color: rgb(0.45, 0.48, 0.55),
  });

  page.drawLine({
    start: { x: pageWidth - margin - 170, y: sigY },
    end: { x: pageWidth - margin, y: sigY },
    thickness: 0.7,
    color: rgb(0.6, 0.64, 0.7),
  });
  page.drawText('Podpis osoby upoważnionej do odbioru', {
    x: pageWidth - margin - 170,
    y: sigY - 12,
    size: 7.5,
    font: regular,
    color: rgb(0.45, 0.48, 0.55),
  });

  const pdfBytes = await pdfDoc.save();
  const safeNum = (data.invoiceNumber || 'faktura').replace(/[^a-zA-Z0-9_-]/g, '_');
  triggerPdfDownload(pdfBytes, `faktura-${safeNum}.pdf`);
}

export interface CvExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface CvEducationItem {
  id: string;
  school: string;
  degree: string;
  period: string;
}

export interface CvPdfInput {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  city: string;
  links: string;
  summary: string;
  experience: CvExperienceItem[];
  education: CvEducationItem[];
  skills: string;
  languages: string;
  rodoClause: string;
}

export async function generateCvPdf(data: CvPdfInput): Promise<void> {
  const { pdfDoc, regular, bold, rgb } = await createPolishPdfDoc();

  const pageWidth = 595.28;
  const pageHeight = 841.89;
  const margin = 44;
  const contentWidth = pageWidth - margin * 2;

  let page = pdfDoc.addPage([pageWidth, pageHeight]);

  // Górny pasek nagłówka
  page.drawRectangle({
    x: 0,
    y: pageHeight - 105,
    width: pageWidth,
    height: 105,
    color: rgb(0.24, 0.22, 0.65),
  });

  page.drawText(data.fullName || 'Imię i Nazwisko', {
    x: margin,
    y: pageHeight - 44,
    size: 22,
    font: bold,
    color: rgb(1, 1, 1),
  });

  if (data.jobTitle) {
    page.drawText(data.jobTitle, {
      x: margin,
      y: pageHeight - 65,
      size: 12,
      font: regular,
      color: rgb(0.88, 0.9, 1),
    });
  }

  const contactParts = [data.email, data.phone, data.city, data.links].filter(Boolean);
  if (contactParts.length > 0) {
    page.drawText(contactParts.join('  •  '), {
      x: margin,
      y: pageHeight - 88,
      size: 8.5,
      font: regular,
      color: rgb(0.82, 0.85, 0.98),
    });
  }

  let y = pageHeight - 132;

  const ensureSpace = (needed: number) => {
    if (y - needed < margin + 30) {
      page = pdfDoc.addPage([pageWidth, pageHeight]);
      y = pageHeight - margin;
    }
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(34);
    page.drawText(title.toUpperCase(), {
      x: margin,
      y,
      size: 10.5,
      font: bold,
      color: rgb(0.31, 0.27, 0.9),
    });
    y -= 6;
    page.drawLine({
      start: { x: margin, y },
      end: { x: pageWidth - margin, y },
      thickness: 1,
      color: rgb(0.86, 0.88, 0.94),
    });
    y -= 16;
  };

  if (data.summary.trim()) {
    drawSectionHeading('O mnie / Podsumowanie zawodowe');
    const lines = wrapText(data.summary, regular, 9.5, contentWidth);
    for (const l of lines) {
      ensureSpace(15);
      if (l) {
        page.drawText(l, { x: margin, y, size: 9.5, font: regular, color: rgb(0.18, 0.2, 0.26) });
      }
      y -= 14;
    }
    y -= 10;
  }

  if (data.experience.length > 0) {
    drawSectionHeading('Doświadczenie zawodowe');
    for (const exp of data.experience) {
      ensureSpace(46);
      page.drawText(exp.role || 'Stanowisko', {
        x: margin,
        y,
        size: 10.5,
        font: bold,
        color: rgb(0.12, 0.14, 0.2),
      });
      if (exp.period) {
        const pw = regular.widthOfTextAtSize(exp.period, 9);
        page.drawText(exp.period, {
          x: pageWidth - margin - pw,
          y,
          size: 9,
          font: regular,
          color: rgb(0.42, 0.45, 0.52),
        });
      }
      y -= 14;

      if (exp.company) {
        page.drawText(exp.company, {
          x: margin,
          y,
          size: 9.5,
          font: bold,
          color: rgb(0.35, 0.38, 0.46),
        });
        y -= 14;
      }

      if (exp.description.trim()) {
        const descLines = wrapText(exp.description, regular, 9.2, contentWidth);
        for (const l of descLines) {
          ensureSpace(14);
          if (l) {
            page.drawText(l, {
              x: margin,
              y,
              size: 9.2,
              font: regular,
              color: rgb(0.2, 0.22, 0.28),
            });
          }
          y -= 13;
        }
      }
      y -= 8;
    }
  }

  if (data.education.length > 0) {
    drawSectionHeading('Wykształcenie');
    for (const edu of data.education) {
      ensureSpace(34);
      page.drawText(edu.school || 'Uczelnia / Szkoła', {
        x: margin,
        y,
        size: 10,
        font: bold,
        color: rgb(0.12, 0.14, 0.2),
      });
      if (edu.period) {
        const pw = regular.widthOfTextAtSize(edu.period, 9);
        page.drawText(edu.period, {
          x: pageWidth - margin - pw,
          y,
          size: 9,
          font: regular,
          color: rgb(0.42, 0.45, 0.52),
        });
      }
      y -= 13;
      if (edu.degree) {
        page.drawText(edu.degree, {
          x: margin,
          y,
          size: 9.2,
          font: regular,
          color: rgb(0.24, 0.26, 0.32),
        });
        y -= 14;
      }
      y -= 5;
    }
    y -= 6;
  }

  if (data.skills.trim()) {
    drawSectionHeading('Umiejętności');
    const skillLines = wrapText(data.skills, regular, 9.5, contentWidth);
    for (const l of skillLines) {
      ensureSpace(14);
      if (l) {
        page.drawText(l, { x: margin, y, size: 9.5, font: regular, color: rgb(0.18, 0.2, 0.26) });
      }
      y -= 14;
    }
    y -= 8;
  }

  if (data.languages.trim()) {
    drawSectionHeading('Języki obce');
    const langLines = wrapText(data.languages, regular, 9.5, contentWidth);
    for (const l of langLines) {
      ensureSpace(14);
      if (l) {
        page.drawText(l, { x: margin, y, size: 9.5, font: regular, color: rgb(0.18, 0.2, 0.26) });
      }
      y -= 14;
    }
  }

  if (data.rodoClause.trim()) {
    const pages = pdfDoc.getPages();
    const lastPage = pages[pages.length - 1];
    const rodoLines = wrapText(data.rodoClause, regular, 7.5, contentWidth);
    let ry = 22 + (rodoLines.length - 1) * 9.5;
    for (const rl of rodoLines) {
      lastPage.drawText(rl, {
        x: margin,
        y: ry,
        size: 7.5,
        font: regular,
        color: rgb(0.45, 0.48, 0.55),
      });
      ry -= 9.5;
    }
  }

  const pdfBytes = await pdfDoc.save();
  const safeName = (data.fullName || 'cv').toLowerCase().replace(/[^a-z0-9_-]+/g, '-');
  triggerPdfDownload(pdfBytes, `cv-${safeName}.pdf`);
}
