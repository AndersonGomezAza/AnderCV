import Link from "next/link";
import { getProfile, getJobApplications } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";
import { ScoreGauge } from "@/components/score-gauge";
import { FileText, FileType, Download, FolderDown } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function VersionesPage() {
  const [profile, jobApplications] = await Promise.all([
    getProfile(),
    getJobApplications(),
  ]);

  const profileComplete =
    Boolean(profile.fullName) && profile.experiences.length > 0;
  const jobsWithVersions = jobApplications.filter((j) => j.tailoredResumes.length > 0);

  return (
    <div className="space-y-8">
      <FadeIn>
        <h1 className="text-2xl font-semibold tracking-tight">Descargas</h1>
        <p className="mt-1 text-muted-foreground">
          Tu CV maestro y todas las versiones adaptadas que has generado.
        </p>
      </FadeIn>

      <FadeIn delay={0.05}>
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2.5 text-base">
              <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <FolderDown className="size-4" />
              </span>
              CV maestro
            </CardTitle>
          </CardHeader>
          <CardContent>
            {!profileComplete ? (
              <p className="text-sm text-muted-foreground">
                Completa tu perfil y experiencia en el{" "}
                <Link href="/editor" className="font-medium text-primary underline-offset-4 hover:underline">
                  editor
                </Link>{" "}
                para habilitar las descargas.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                <Button asChild size="sm">
                  <a href="/api/export/pdf?mode=pretty">
                    <FileText className="size-4" /> PDF bonito
                  </a>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <a href="/api/export/pdf?mode=ats">
                    <FileType className="size-4" /> PDF ATS
                  </a>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <a href="/api/export/docx">
                    <Download className="size-4" /> Word (ATS)
                  </a>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </FadeIn>

      <div className="space-y-4">
        <h2 className="text-lg font-medium">Versiones adaptadas a ofertas</h2>
        {jobsWithVersions.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Aun no has generado versiones adaptadas. Ve a{" "}
            <Link href="/ofertas" className="font-medium text-primary underline-offset-4 hover:underline">
              Adaptar a oferta
            </Link>
            .
          </p>
        )}
        <Stagger className="space-y-4">
          {jobsWithVersions.map((job) => (
            <StaggerItem key={job.id}>
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle className="text-base">
                    {job.title}{" "}
                    {job.company && (
                      <span className="font-normal text-muted-foreground">
                        · {job.company}
                      </span>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {job.tailoredResumes.map((version) => (
                    <div
                      key={version.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-muted/30 p-3"
                    >
                      <div className="flex items-center gap-3">
                        <ScoreGauge value={version.atsScore} size={44} />
                        <span className="text-sm text-muted-foreground">
                          {version.createdAt.toLocaleString("es-CO")}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Button asChild size="sm">
                          <a href={`/api/export/pdf?mode=pretty&versionId=${version.id}`}>
                            <FileText className="size-4" /> PDF bonito
                          </a>
                        </Button>
                        <Button asChild size="sm" variant="outline">
                          <a href={`/api/export/pdf?mode=ats&versionId=${version.id}`}>
                            <FileType className="size-4" /> PDF ATS
                          </a>
                        </Button>
                        <Button asChild size="sm" variant="outline">
                          <a href={`/api/export/docx?versionId=${version.id}`}>
                            <Download className="size-4" /> Word
                          </a>
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </div>
  );
}
