import { notFound } from "next/navigation";
import { getJobApplication } from "@/lib/data";
import { isAiEnabled } from "@/lib/anthropic";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DeleteJobButton } from "./delete-job-button";
import { TailorPanel } from "./tailor-panel";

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
      <div className="flex items-start justify-between gap-4">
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
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Descripcion de la oferta</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="whitespace-pre-wrap text-sm text-muted-foreground">
            {jobApplication.description}
          </p>
        </CardContent>
      </Card>

      <TailorPanel
        jobApplicationId={jobApplication.id}
        aiEnabled={isAiEnabled()}
        initialVersions={jobApplication.tailoredResumes.map((v) => ({
          id: v.id,
          atsScore: v.atsScore,
          createdAt: v.createdAt.toISOString(),
          content: v.content,
        }))}
      />
    </div>
  );
}
