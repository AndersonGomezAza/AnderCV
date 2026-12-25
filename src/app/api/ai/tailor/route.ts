import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getProfile } from "@/lib/data";
import { profileToResumeData } from "@/lib/resume-shape";
import { isAiEnabled, tailorResume, AI_MODEL } from "@/lib/anthropic";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (!isAiEnabled()) {
    return NextResponse.json(
      {
        error:
          "La IA no esta activada. Configura ANTHROPIC_API_KEY en tu archivo .env para usar esta funcion.",
      },
      { status: 400 }
    );
  }

  const body = await request.json().catch(() => null);
  const jobApplicationId = body?.jobApplicationId as string | undefined;
  if (!jobApplicationId) {
    return NextResponse.json(
      { error: "Falta jobApplicationId" },
      { status: 400 }
    );
  }

  const jobApplication = await prisma.jobApplication.findUnique({
    where: { id: jobApplicationId },
  });
  if (!jobApplication) {
    return NextResponse.json({ error: "Oferta no encontrada" }, { status: 404 });
  }

  const profile = await getProfile();
  const resumeData = profileToResumeData(profile);

  try {
    const content = await tailorResume(resumeData, jobApplication.description);

    const tailoredResume = await prisma.tailoredResume.create({
      data: {
        jobApplicationId,
        model: AI_MODEL,
        atsScore: content.atsScore,
        content,
      },
    });

    return NextResponse.json({ tailoredResume });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Error generando el CV adaptado.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
