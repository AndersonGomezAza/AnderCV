import Link from "next/link";
import { getJobApplications } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";
import { NewJobForm } from "./new-job-form";
import { Sparkles, Briefcase, ArrowRight, Inbox } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function OfertasPage() {
  const jobApplications = await getJobApplications();

  return (
    <div className="space-y-8">
      <FadeIn>
        <h1 className="text-2xl font-semibold tracking-tight">
          Adaptar tu CV a una oferta
        </h1>
        <p className="mt-1 text-muted-foreground">
          Pega la descripcion de una vacante y genera una version de tu hoja de
          vida optimizada para esa oferta y sus filtros ATS.
        </p>
      </FadeIn>

      <FadeIn delay={0.05}>
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2.5 text-base">
              <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <Sparkles className="size-4" />
              </span>
              Nueva oferta
            </CardTitle>
          </CardHeader>
          <CardContent>
            <NewJobForm />
          </CardContent>
        </Card>
      </FadeIn>

      <div className="space-y-3">
        <h2 className="text-lg font-medium">Ofertas guardadas</h2>
        {jobApplications.length === 0 && (
          <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed py-12 text-center">
            <Inbox className="size-8 text-muted-foreground/50" />
            <p className="text-sm text-muted-foreground">
              Aun no has agregado ninguna oferta.
            </p>
          </div>
        )}
        <Stagger className="space-y-3">
          {jobApplications.map((job) => (
            <StaggerItem key={job.id}>
              <Link href={`/ofertas/${job.id}`}>
                <Card className="group shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-soft-lg">
                  <CardContent className="flex items-center justify-between gap-4 py-4">
                    <div className="flex items-center gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                        <Briefcase className="size-4" />
                      </span>
                      <div>
                        <p className="font-medium">{job.title || "Sin titulo"}</p>
                        <p className="text-sm text-muted-foreground">
                          {job.company || "Empresa no especificada"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary">
                        {job.tailoredResumes.length} version(es)
                      </Badge>
                      <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </div>
  );
}
