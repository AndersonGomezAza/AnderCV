import Link from "next/link";
import { getJobApplications } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { NewJobForm } from "./new-job-form";

export const dynamic = "force-dynamic";

export default async function OfertasPage() {
  const jobApplications = await getJobApplications();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Adaptar tu CV a una oferta
        </h1>
        <p className="mt-1 text-muted-foreground">
          Pega la descripcion de una vacante y genera una version de tu hoja de
          vida optimizada para esa oferta y sus filtros ATS.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Nueva oferta</CardTitle>
        </CardHeader>
        <CardContent>
          <NewJobForm />
        </CardContent>
      </Card>

      <div className="space-y-3">
        <h2 className="text-lg font-medium">Ofertas guardadas</h2>
        {jobApplications.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Aun no has agregado ninguna oferta.
          </p>
        )}
        {jobApplications.map((job) => (
          <Link key={job.id} href={`/ofertas/${job.id}`}>
            <Card className="transition-colors hover:bg-muted/40">
              <CardContent className="flex items-center justify-between py-4">
                <div>
                  <p className="font-medium">{job.title || "Sin titulo"}</p>
                  <p className="text-sm text-muted-foreground">
                    {job.company || "Empresa no especificada"}
                  </p>
                </div>
                <Badge variant="secondary">
                  {job.tailoredResumes.length} version(es)
                </Badge>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
