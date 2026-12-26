import { NextRequest, NextResponse } from "next/server";
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
} from "docx";
import { getProfile, getTailoredResume } from "@/lib/data";
import {
  profileToResumeData,
  tailoredContentToResumeData,
  tailoredContentSchema,
  type ResumeData,
} from "@/lib/resume-shape";
import { slugify } from "@/lib/slug";

export const runtime = "nodejs";

function formatRange(start: string, end: string, current: boolean) {
  const endLabel = current ? "Actualidad" : end;
  return [start, endLabel].filter(Boolean).join(" - ");
}

function buildDocument(data: ResumeData) {
  const contact = [
    data.email,
    data.phone,
    data.location,
    data.linkedin,
    data.github,
    data.website,
  ].filter(Boolean);

  const children: Paragraph[] = [
    new Paragraph({
      alignment: AlignmentType.LEFT,
      children: [new TextRun({ text: data.fullName, bold: true, size: 32 })],
    }),
  ];

  if (data.headline) {
    children.push(
      new Paragraph({ children: [new TextRun({ text: data.headline, size: 22 })] })
    );
  }

  if (contact.length) {
    children.push(
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: contact.join(" | "), size: 20 })],
      })
    );
  }

  function sectionTitle(text: string) {
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 200, after: 100 },
        children: [new TextRun({ text: text.toUpperCase(), bold: true })],
      })
    );
  }

  if (data.summary) {
    sectionTitle("Perfil Profesional");
    children.push(new Paragraph({ children: [new TextRun({ text: data.summary })] }));
  }

  if (data.experiences.length) {
    sectionTitle("Experiencia Profesional");
    for (const exp of data.experiences) {
      children.push(
        new Paragraph({
          spacing: { before: 150 },
          children: [
            new TextRun({ text: `${exp.role} - ${exp.company}`, bold: true }),
          ],
        })
      );
      const meta = [exp.location, formatRange(exp.startDate, exp.endDate, exp.current)]
        .filter(Boolean)
        .join(" | ");
      if (meta) {
        children.push(
          new Paragraph({ children: [new TextRun({ text: meta, italics: true, size: 20 })] })
        );
      }
      for (const bullet of exp.bullets) {
        children.push(
          new Paragraph({ bullet: { level: 0 }, children: [new TextRun({ text: bullet })] })
        );
      }
    }
  }

  if (data.educations.length) {
    sectionTitle("Educacion");
    for (const edu of data.educations) {
      children.push(
        new Paragraph({
          spacing: { before: 100 },
          children: [new TextRun({ text: edu.degree, bold: true })],
        })
      );
      const meta = [
        edu.institution,
        edu.location,
        formatRange(edu.startYear, edu.endYear, edu.inProgress),
      ]
        .filter(Boolean)
        .join(" | ");
      if (meta) {
        children.push(new Paragraph({ children: [new TextRun({ text: meta, size: 20 })] }));
      }
    }
  }

  if (data.skillGroups.length) {
    sectionTitle("Habilidades Tecnicas");
    for (const group of data.skillGroups) {
      children.push(
        new Paragraph({
          spacing: { before: 100 },
          children: [new TextRun({ text: group.category, bold: true })],
        })
      );
      for (const item of group.items) {
        children.push(
          new Paragraph({ bullet: { level: 0 }, children: [new TextRun({ text: item })] })
        );
      }
    }
  }

  if (data.certifications.length) {
    sectionTitle("Certificaciones");
    for (const cert of data.certifications) {
      const text = [cert.name, cert.issuer, cert.year ? `(${cert.year})` : ""]
        .filter(Boolean)
        .join(" - ");
      children.push(new Paragraph({ bullet: { level: 0 }, children: [new TextRun({ text })] }));
    }
  }

  if (data.languages.length) {
    sectionTitle("Idiomas");
    for (const lang of data.languages) {
      children.push(
        new Paragraph({
          bullet: { level: 0 },
          children: [new TextRun({ text: `${lang.name} (${lang.level})` })],
        })
      );
    }
  }

  return new Document({
    sections: [{ properties: {}, children }],
  });
}

export async function GET(request: NextRequest) {
  const versionId = request.nextUrl.searchParams.get("versionId");
  const profile = await getProfile();

  let resumeData = profileToResumeData(profile);
  let suffix = "";

  if (versionId) {
    const version = await getTailoredResume(versionId);
    if (!version) {
      return NextResponse.json({ error: "Version no encontrada" }, { status: 404 });
    }
    const content = tailoredContentSchema.parse(version.content);
    resumeData = tailoredContentToResumeData(profile, content);
    suffix = `-${slugify(version.jobApplication.company || version.jobApplication.title)}`;
  }

  if (!resumeData.fullName) {
    return NextResponse.json(
      { error: "Completa tu perfil antes de descargar el CV." },
      { status: 400 }
    );
  }

  const buffer = await Packer.toBuffer(buildDocument(resumeData));
  const filename = `${slugify(resumeData.fullName)}-CV${suffix}-ATS.docx`;

  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
