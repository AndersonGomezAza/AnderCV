import Link from "next/link";
import { getProfile, getJobApplications } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileEdit, Briefcase, Download, FileText, FileType } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [profile, jobApplications] = await Promise.all([
    getProfile(),
    getJobApplications(),
  ]);

  const stats = [
    { label: "Experiencias", value: profile.experiences.length },
    { label: "Estudios", value: profile.educations.length },
    { label: "Certificaciones", value: profile.certifications.length },
    { label: "Grupos de habilidades", value: profile.skillGroups.length },
  ];

  const profileComplete =
    Boolean(profile.fullName) &&
    Boolean(profile.summary) &&
    profile.experiences.length > 0;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Hola{profile.fullName ? `, ${profile.fullName.split(" ")[0]}` : ""} 👋
        </h1>
        <p className="mt-1 text-muted-foreground">
          Este es el estado actual de tu hoja de vida.
        </p>
      </div>

      {!profileComplete && (
        <Card className="border-amber-300 bg-amber-50 dark:border-amber-900 dark:bg-amber-950">
          <CardContent className="flex items-center justify-between py-4">
            <p className="text-sm text-amber-900 dark:text-amber-200">
              Tu hoja de vida aun esta incompleta. Completa tu perfil y experiencia
              para poder descargarla.
            </p>
            <Button asChild size="sm">
              <Link href="/editor">Completar ahora</Link>
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="py-5">
              <p className="text-2xl font-semibold">{s.value}</p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <FileEdit className="size-4" /> Editar hoja de vida
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Agrega o actualiza tu experiencia, educacion, habilidades y mas.
            </p>
            <Button asChild variant="secondary" className="w-full">
              <Link href="/editor">Ir al editor</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Briefcase className="size-4" /> Adaptar a una oferta
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Pega una oferta de empleo y genera una version de tu CV optimizada
              con IA para pasar los filtros ATS.
            </p>
            <Button asChild variant="secondary" className="w-full">
              <Link href="/ofertas">
                {jobApplications.length > 0
                  ? `Ver ${jobApplications.length} oferta(s)`
                  : "Pegar una oferta"}
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Download className="size-4" /> Descargar tu CV maestro
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            {profileComplete ? (
              <>
                <Button asChild>
                  <a href="/api/export/pdf?mode=pretty">
                    <FileText className="size-4" /> PDF bonito
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href="/api/export/pdf?mode=ats">
                    <FileType className="size-4" /> PDF ATS
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href="/api/export/docx">
                    <FileType className="size-4" /> Word (ATS)
                  </a>
                </Button>
              </>
            ) : (
              <>
                <Button disabled>
                  <FileText className="size-4" /> PDF bonito
                </Button>
                <Button variant="outline" disabled>
                  <FileType className="size-4" /> PDF ATS
                </Button>
                <Button variant="outline" disabled>
                  <FileType className="size-4" /> Word (ATS)
                </Button>
                <Badge variant="secondary">
                  Completa tu perfil para habilitar las descargas
                </Badge>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
