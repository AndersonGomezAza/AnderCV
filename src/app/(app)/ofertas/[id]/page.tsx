import { notFound } from "next/navigation";
import { getJobApplication } from "@/lib/data";
import { isAiEnabled } from "@/lib/anthropic";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FadeIn } from "@/components/motion";
import { FileText } from "lucide-react";
import { DeleteJobButton } from "./delete-job-button";
import { TailorPanel } from "./tailor-panel";

export const dynamic = "force-dynamic";

export default async function JobApplicationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const jobApplication = await getJobApplication(id);
  if (!jobApplication) notFound();

  return (
    <div className="space-y-6">
      <FadeIn className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            {jobApplication.title || "Oferta"}
          </h1>
          <p className="mt-1 text-muted-foreground">
            {jobApplication.company}
            {jobApplication.sourceUrl ? ` · ${jobApplication.sourceUrl}` : ""}
          </p>
        </div>
        <DeleteJobButton jobApplicationId={jobApplication.id} />
      </FadeIn>

      <FadeIn delay={0.05}>
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2.5 text-base">
              <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <FileText className="size-4" />
              </span>
              Descripcion de la oferta
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap text-sm text-muted-foreground">
              {jobApplication.description}
            </p>
          </CardContent>
        </Card>
      </FadeIn>

      <TailorPanel
        jobApplicationId={jobApplication.id}
        aiEnabled={isAiEnabled()}
        initialVersions={jobApplication.tailoredResumes.map((v) => ({
          id: v.id,
          atsScore: v.atsScore,
          createdAtLabel: v.createdAt.toLocaleString("es-CO"),
          content: v.content,
        }))}
      />
    </div>
  );
}
