import { NextRequest, NextResponse } from "next/server";
import { renderToBuffer } from "@react-pdf/renderer";
import { getProfile, getTailoredResume } from "@/lib/data";
import {
  profileToResumeData,
  tailoredContentToResumeData,
  tailoredContentSchema,
} from "@/lib/resume-shape";
import { PrettyResumeTemplate } from "@/lib/pdf/pretty-template";
import { AtsResumeTemplate } from "@/lib/pdf/ats-template";
import { slugify } from "@/lib/slug";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const mode = request.nextUrl.searchParams.get("mode") === "ats" ? "ats" : "pretty";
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

  const buffer = await renderToBuffer(
    mode === "ats" ? (
      <AtsResumeTemplate data={resumeData} />
    ) : (
      <PrettyResumeTemplate data={resumeData} />
    )
  );

  const filename = `${slugify(resumeData.fullName)}-CV${suffix}${
    mode === "ats" ? "-ATS" : ""
  }.pdf`;

  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
