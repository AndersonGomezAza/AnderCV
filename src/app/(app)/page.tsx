import Link from "next/link";
import { getProfile, getJobApplications } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CountUp, FadeIn, Stagger, StaggerItem } from "@/components/motion";
import {
  FileEdit,
  Briefcase,
  Download,
  FileText,
  FileType,
  GraduationCap,
  Award,
  Layers,
  ArrowRight,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [profile, jobApplications] = await Promise.all([
    getProfile(),
    getJobApplications(),
  ]);

  const stats = [
    { label: "Experiencias", value: profile.experiences.length, icon: Briefcase },
    { label: "Estudios", value: profile.educations.length, icon: GraduationCap },
    { label: "Certificaciones", value: profile.certifications.length, icon: Award },
    { label: "Grupos de habilidades", value: profile.skillGroups.length, icon: Layers },
  ];

  const profileComplete =
    Boolean(profile.fullName) &&
    Boolean(profile.summary) &&
    profile.experiences.length > 0;

  return (
    <div className="space-y-8">
      <FadeIn>
        <h1 className="text-3xl font-semibold tracking-tight">
          Hola{profile.fullName ? `, ${profile.fullName.split(" ")[0]}` : ""}{" "}
          <span
            className="inline-block animate-[wave_1.8s_ease-in-out_1]"
            style={{ transformOrigin: "70% 70%" }}
          >
            👋
          </span>
        </h1>
        <p className="mt-1.5 text-muted-foreground">
          Este es el estado actual de tu hoja de vida.
        </p>
      </FadeIn>

      {!profileComplete && (
        <FadeIn delay={0.05}>
          <Card className="border-amber-300/60 bg-amber-50 dark:border-amber-900 dark:bg-amber-950">
            <CardContent className="flex flex-wrap items-center justify-between gap-3 py-4">
              <p className="text-sm text-amber-900 dark:text-amber-200">
                Tu hoja de vida aun esta incompleta. Completa tu perfil y experiencia
                para poder descargarla.
              </p>
              <Button asChild size="sm">
                <Link href="/editor">Completar ahora</Link>
              </Button>
            </CardContent>
          </Card>
        </FadeIn>
      )}

      <Stagger className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <StaggerItem key={s.label}>
              <Card className="group shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-soft-lg">
                <CardContent className="flex items-start justify-between py-5">
                  <div>
                    <p className="font-mono text-3xl font-semibold tabular-nums text-glow">
                      <CountUp value={s.value} />
                    </p>
                    <p className="text-sm text-muted-foreground">{s.label}</p>
                  </div>
                  <div className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground transition-transform duration-200 group-hover:scale-110">
                    <Icon className="size-4.5" />
                  </div>
                </CardContent>
              </Card>
            </StaggerItem>
          );
        })}
      </Stagger>

      <div className="grid gap-4 md:grid-cols-2">
        <FadeIn delay={0.1}>
          <Card className="group h-full shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-soft-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2.5 text-base">
                <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <FileEdit className="size-4" />
                </span>
                Editar hoja de vida
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Agrega o actualiza tu experiencia, educacion, habilidades y mas.
              </p>
              <Button asChild variant="secondary" className="w-full">
                <Link href="/editor">
                  Ir al editor
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </FadeIn>

        <FadeIn delay={0.15}>
          <Card className="group h-full shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-soft-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2.5 text-base">
                <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <Briefcase className="size-4" />
                </span>
                Adaptar a una oferta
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
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </FadeIn>
      </div>

      <FadeIn delay={0.2}>
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2.5 text-base">
              <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <Download className="size-4" />
              </span>
              Descargar tu CV maestro
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap items-center gap-3">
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
      </FadeIn>
    </div>
  );
}
