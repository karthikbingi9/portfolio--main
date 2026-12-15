import {
  ABOUT_CONTENT,
  CERTIFICATIONS_DATA,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  FEATURED_PROJECTS,
  PERSONAL_INFO,
  SKILL_CATEGORIES,
} from '../data/portfolio';

type PdfFont = 'F1' | 'F2'; // F1 = Helvetica Regular, F2 = Helvetica Bold

interface PdfLine {
  text: string;
  font: PdfFont;
  size: number;
  leading: number;
  indent?: number;
  ruleAfter?: boolean;
  spaceBefore?: number;
}

const PAGE_WIDTH = 595.28; // A4 width in pt
const PAGE_HEIGHT = 841.89; // A4 height in pt
const MARGIN_X = 48;
const MARGIN_TOP = 50;
const MARGIN_BOTTOM = 48;

function toAscii(text: string): string {
  return text
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2022|\u00B7/g, '|')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapePdfString(value: string): string {
  return toAscii(value)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const clean = toAscii(text);
  if (!clean) return [];
  const words = clean.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function buildResumeLines(): PdfLine[] {
  const lines: PdfLine[] = [];

  // Header
  lines.push({
    text: PERSONAL_INFO.fullName.toUpperCase(),
    font: 'F2',
    size: 18,
    leading: 22,
  });
  lines.push({
    text: `${PERSONAL_INFO.headline} | ${PERSONAL_INFO.location}`,
    font: 'F1',
    size: 10,
    leading: 14,
  });
  lines.push({
    text: `${PERSONAL_INFO.email} | github.com/${PERSONAL_INFO.githubUsername} | linkedin.com/in/karthikbingi | ${PERSONAL_INFO.domain}`,
    font: 'F1',
    size: 9,
    leading: 13,
    ruleAfter: true,
  });

  // Professional Summary
  lines.push({
    text: 'PROFESSIONAL SUMMARY',
    font: 'F2',
    size: 10.5,
    leading: 14,
    spaceBefore: 8,
    ruleAfter: true,
  });
  for (const wrapped of wrapText(`${PERSONAL_INFO.heroIntro} ${ABOUT_CONTENT.lead}`, 94)) {
    lines.push({ text: wrapped, font: 'F1', size: 9.5, leading: 13 });
  }

  // Technical Skills
  lines.push({
    text: 'TECHNICAL SKILLS',
    font: 'F2',
    size: 10.5,
    leading: 14,
    spaceBefore: 10,
    ruleAfter: true,
  });
  for (const category of SKILL_CATEGORIES) {
    const skillNames = category.skills.map((s) => s.name).join(', ');
    const wrapped = wrapText(`${category.title}: ${skillNames}`, 94);
    wrapped.forEach((line, idx) => {
      lines.push({
        text: line,
        font: idx === 0 ? 'F1' : 'F1',
        size: 9.3,
        leading: 12.8,
        indent: idx === 0 ? 0 : 8,
      });
    });
  }

  // Education
  lines.push({
    text: 'EDUCATION',
    font: 'F2',
    size: 10.5,
    leading: 14,
    spaceBefore: 10,
    ruleAfter: true,
  });
  for (const edu of EDUCATION_DATA) {
    lines.push({
      text: `${edu.degree} in ${edu.specialization} (${edu.period})`,
      font: 'F2',
      size: 9.8,
      leading: 13.5,
    });
    lines.push({
      text: `${edu.institution}, ${edu.location} | ${edu.verifiedStanding}`,
      font: 'F1',
      size: 9.2,
      leading: 12.5,
    });
    const courseworkText = `Relevant Coursework: ${edu.coursework.join(', ')}`;
    for (const wrapped of wrapText(courseworkText, 94)) {
      lines.push({ text: wrapped, font: 'F1', size: 9, leading: 12.2 });
    }
  }

  // Featured Projects (top 5 verified DevOps/Cloud & Academic projects for clean 1-2 page ATS layout)
  lines.push({
    text: 'VERIFIED PROJECTS & HANDS-ON LABS',
    font: 'F2',
    size: 10.5,
    leading: 14,
    spaceBefore: 10,
    ruleAfter: true,
  });
  for (const project of FEATURED_PROJECTS.slice(0, 6)) {
    lines.push({
      text: `${project.name} (${project.status}) - ${project.githubUrl}`,
      font: 'F2',
      size: 9.5,
      leading: 13,
      spaceBefore: 4,
    });
    lines.push({
      text: `Stack: ${project.technologies.join(', ')}`,
      font: 'F1',
      size: 8.8,
      leading: 12,
    });
    for (const wrapped of wrapText(`- ${project.summary}`, 92)) {
      lines.push({ text: wrapped, font: 'F1', size: 9, leading: 12.2, indent: 6 });
    }
    if (project.keyFeatures[0]) {
      for (const wrapped of wrapText(`- ${project.keyFeatures[0]}`, 92)) {
        lines.push({ text: wrapped, font: 'F1', size: 9, leading: 12.2, indent: 6 });
      }
    }
  }

  // Experience & Practical Training
  lines.push({
    text: 'EXPERIENCE & PRACTICAL TRAINING',
    font: 'F2',
    size: 10.5,
    leading: 14,
    spaceBefore: 10,
    ruleAfter: true,
  });
  for (const exp of EXPERIENCE_DATA) {
    lines.push({
      text: `${exp.title} | ${exp.kind}`,
      font: 'F2',
      size: 9.5,
      leading: 13,
      spaceBefore: 4,
    });
    lines.push({
      text: `${exp.organization} - ${exp.location} (${exp.period})`,
      font: 'F1',
      size: 8.9,
      leading: 12,
    });
    for (const activity of exp.activities.slice(0, 3)) {
      for (const wrapped of wrapText(`- ${activity}`, 92)) {
        lines.push({ text: wrapped, font: 'F1', size: 9, leading: 12.2, indent: 6 });
      }
    }
  }

  // Verified Certifications (only rendered if present)
  if (CERTIFICATIONS_DATA.length > 0) {
    lines.push({
      text: 'CERTIFICATIONS',
      font: 'F2',
      size: 10.5,
      leading: 14,
      spaceBefore: 10,
      ruleAfter: true,
    });
    for (const cert of CERTIFICATIONS_DATA) {
      lines.push({
        text: `${cert.title} - ${cert.issuer} (${cert.date})`,
        font: 'F1',
        size: 9.2,
        leading: 12.5,
      });
    }
  }

  return lines;
}

/**
 * Generates an ATS-friendly, strictly monochromatic A4 PDF document (PDF 1.4)
 * directly from verified portfolio data with zero external PDF library overhead.
 */
export function generateAtsResumePdfBytes(): Uint8Array {
  const lines = buildResumeLines();
  const pageStreams: string[] = [];
  let commands: string[] = [];
  let cursorY = PAGE_HEIGHT - MARGIN_TOP;

  const pushPage = () => {
    if (commands.length > 0) {
      pageStreams.push(commands.join('\n'));
      commands = [];
    }
    cursorY = PAGE_HEIGHT - MARGIN_TOP;
  };

  for (const line of lines) {
    const needed = (line.spaceBefore ?? 0) + line.leading + (line.ruleAfter ? 6 : 0);
    if (cursorY - needed < MARGIN_BOTTOM) {
      pushPage();
    }

    cursorY -= line.spaceBefore ?? 0;
    const x = MARGIN_X + (line.indent ?? 0);
    commands.push(
      `BT /${line.font} ${line.size.toFixed(1)} Tf 0 0 0 rg ${x.toFixed(2)} ${cursorY.toFixed(2)} Td (${escapePdfString(line.text)}) Tj ET`,
    );

    if (line.ruleAfter) {
      const ruleY = cursorY - 4;
      commands.push(
        `0.65 w 0.15 0.15 0.15 RG ${MARGIN_X.toFixed(2)} ${ruleY.toFixed(2)} m ${(PAGE_WIDTH - MARGIN_X).toFixed(2)} ${ruleY.toFixed(2)} l S`,
      );
      cursorY -= 6;
    }

    cursorY -= line.leading;
  }

  pushPage();

  // Assemble standard PDF 1.4 objects
  const objects: string[] = [];
  const addObject = (body: string): number => {
    objects.push(body);
    return objects.length;
  };

  const fontRegularId = addObject('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  const fontBoldId = addObject('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');

  const pageIds: number[] = [];
  const pagesPlaceholderIndex = objects.length;
  const pagesObjId = addObject('<< /Type /Pages /Kids [] /Count 0 >>');

  for (const stream of pageStreams) {
    const contentId = addObject(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
    const pageId = addObject(
      `<< /Type /Page /Parent ${pagesObjId} 0 R /MediaBox [0 0 ${PAGE_WIDTH.toFixed(2)} ${PAGE_HEIGHT.toFixed(2)}] /Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> >> /Contents ${contentId} 0 R >>`,
    );
    pageIds.push(pageId);
  }

  objects[pagesPlaceholderIndex] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`;
  const catalogId = addObject(`<< /Type /Catalog /Pages ${pagesObjId} 0 R >>`);

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  objects.forEach((body, idx) => {
    offsets.push(pdf.length);
    pdf += `${idx + 1} 0 obj\n${body}\nendobj\n`;
  });

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

  return new TextEncoder().encode(pdf);
}

/**
 * Triggers a clean browser download of the generated ATS-friendly PDF resume.
 */
export function downloadAtsResumePdf(): void {
  const bytes = generateAtsResumePdfBytes();
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  const blob = new Blob([copy], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Bingi_Karthik_DevOps_Cloud_Resume.pdf';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
