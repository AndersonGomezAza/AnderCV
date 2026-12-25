"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Sparkles, FileText, FileType, Download } from "lucide-react";
import { tailoredContentSchema } from "@/lib/resume-shape";

type Version = {
  id: string;
  atsScore: number;
  createdAt: string;
  content: unknown;
};

export function TailorPanel({
  jobApplicationId,
  aiEnabled,
  initialVersions,
}: {
  jobApplicationId: string;
  aiEnabled: boolean;
  initialVersions: Version[];
}) {
  const [versions, setVersions] = useState(initialVersions);
  const [generating, setGenerating] = useState(false);
  const [, startTransition] = useTransition();
  const router = useRouter();

  async function handleGenerate() {
    setGenerating(true);
    try {
      const res = await fetch("/api/ai/tailor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobApplicationId }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error ?? "No se pudo generar el CV adaptado.");
        return;
      }
      setVersions((prev) => [data.tailoredResume, ...prev]);
      toast.success("CV adaptado generado con exito");
      startTransition(() => router.refresh());
    } catch {
      toast.error("Error de red generando el CV adaptado.");
    } finally {
      setGenerating(false);
    }
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Sparkles className="size-4" /> Adaptar con IA
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {!aiEnabled ? (
            <p className="text-sm text-muted-foreground">
              Esta funcion necesita una API key de Anthropic. Agrega{" "}
              <code>ANTHROPIC_API_KEY</code> en tu archivo <code>.env</code>{" "}
              para activarla.
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">
              Genera una version de tu CV con el resumen, logros y habilidades
              reescritos para esta oferta, mas una lista de palabras clave ATS.
            </p>
          )}
          <Button onClick={handleGenerate} disabled={!aiEnabled || generating}>
            {generating ? "Generando..." : "Generar CV adaptado"}
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-3">
        <h2 className="text-lg font-medium">Versiones generadas</h2>
        {versions.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Aun no has generado ninguna version para esta oferta.
          </p>
        )}
        {versions.map((version) => (
          <VersionCard key={version.id} version={version} />
        ))}
      </div>
    </div>
  );
}

function VersionCard({ version }: { version: Version }) {
  const parsed = tailoredContentSchema.safeParse(version.content);
  const content = parsed.success ? parsed.data : null;

  return (
    <Card>
      <CardContent className="space-y-3 py-4">
        <div className="flex items-center justify-between">
          <Badge variant={version.atsScore >= 70 ? "default" : "secondary"}>
            Match ATS: {version.atsScore}/100
          </Badge>
          <span className="text-xs text-muted-foreground">
            {new Date(version.createdAt).toLocaleString("es-CO")}
          </span>
        </div>

        {content && (
          <>
            <p className="text-sm text-muted-foreground">{content.summary}</p>
            {content.atsKeywords.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {content.atsKeywords.map((kw) => (
                  <Badge key={kw} variant="outline">
                    {kw}
                  </Badge>
                ))}
              </div>
            )}
            {content.notes && (
              <p className="rounded-md bg-muted p-2 text-xs text-muted-foreground">
                {content.notes}
              </p>
            )}
          </>
        )}

        <Progress value={version.atsScore} className="h-1.5" />

        <div className="flex flex-wrap gap-2 pt-1">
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
      </CardContent>
    </Card>
  );
}
