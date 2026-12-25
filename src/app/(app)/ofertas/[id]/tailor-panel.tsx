"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScoreGauge } from "@/components/score-gauge";
import { Stagger, StaggerItem, FadeIn } from "@/components/motion";
import { Sparkles, FileText, FileType, Download, Wand2 } from "lucide-react";
import { tailoredContentSchema } from "@/lib/resume-shape";

type Version = {
  id: string;
  atsScore: number;
  createdAtLabel: string;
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
      const created = data.tailoredResume;
      setVersions((prev) => [
        {
          id: created.id,
          atsScore: created.atsScore,
          createdAtLabel: new Date(created.createdAt).toLocaleString("es-CO"),
          content: created.content,
        },
        ...prev,
      ]);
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
      <FadeIn delay={0.1}>
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2.5 text-base">
              <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <motion.span
                  animate={generating ? { rotate: 360 } : { rotate: 0 }}
                  transition={
                    generating
                      ? { duration: 1.2, repeat: Infinity, ease: "linear" }
                      : { duration: 0.3 }
                  }
                  className="flex"
                >
                  <Sparkles className="size-4" />
                </motion.span>
              </span>
              Adaptar con IA
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {!aiEnabled ? (
              <p className="text-sm text-muted-foreground">
                Esta funcion necesita una API key de Anthropic. Agrega{" "}
                <code className="rounded bg-muted px-1 py-0.5">ANTHROPIC_API_KEY</code>{" "}
                en tu archivo <code className="rounded bg-muted px-1 py-0.5">.env</code>{" "}
                para activarla.
              </p>
            ) : (
              <p className="text-sm text-muted-foreground">
                Genera una version de tu CV con el resumen, logros y habilidades
                reescritos para esta oferta, mas una lista de palabras clave ATS.
              </p>
            )}
            <Button onClick={handleGenerate} disabled={!aiEnabled || generating}>
              {generating ? (
                "Generando..."
              ) : (
                <>
                  <Wand2 className="size-4" /> Generar CV adaptado
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </FadeIn>

      <div className="space-y-3">
        <h2 className="text-lg font-medium">Versiones generadas</h2>
        {versions.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Aun no has generado ninguna version para esta oferta.
          </p>
        )}
        <Stagger className="space-y-3">
          {versions.map((version) => (
            <StaggerItem key={version.id}>
              <VersionCard version={version} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </div>
  );
}

function VersionCard({ version }: { version: Version }) {
  const parsed = tailoredContentSchema.safeParse(version.content);
  const content = parsed.success ? parsed.data : null;

  return (
    <Card className="shadow-soft transition-shadow duration-200 hover:shadow-soft-lg">
      <CardContent className="space-y-3 py-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <ScoreGauge value={version.atsScore} />
            <div>
              <p className="text-sm font-medium">Match ATS</p>
              <p className="text-xs text-muted-foreground">
                {version.createdAtLabel}
              </p>
            </div>
          </div>
        </div>

        {content && (
          <>
            <p className="text-sm text-muted-foreground">{content.summary}</p>
            {content.atsKeywords.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {content.atsKeywords.map((kw) => (
                  <Badge
                    key={kw}
                    variant="outline"
                    className="transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    {kw}
                  </Badge>
                ))}
              </div>
            )}
            {content.notes && (
              <p className="rounded-md bg-muted p-2.5 text-xs text-muted-foreground">
                {content.notes}
              </p>
            )}
          </>
        )}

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
