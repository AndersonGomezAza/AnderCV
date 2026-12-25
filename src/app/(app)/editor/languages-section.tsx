"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { upsertLanguage, deleteLanguage } from "@/app/actions/cv";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Pencil, Trash2 } from "lucide-react";
import type { Profile } from "@/lib/data";

type Language = Profile["languages"][number];

export function LanguagesSection({ languages }: { languages: Language[] }) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  return (
    <div className="space-y-4">
      {languages.map((lang) => (
        <Card key={lang.id}>
          <CardContent className="py-4">
            {editingId === lang.id ? (
              <LanguageForm language={lang} onDone={() => setEditingId(null)} />
            ) : (
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-medium">{lang.name}</p>
                  <p className="text-sm text-muted-foreground">{lang.level}</p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    onClick={() => setEditingId(lang.id)}
                  >
                    <Pencil className="size-4" />
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    onClick={() => {
                      if (confirm("¿Eliminar este idioma?")) {
                        startTransition(() => deleteLanguage(lang.id));
                      }
                    }}
                  >
                    <Trash2 className="size-4 text-destructive" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      ))}

      {editingId === "new" ? (
        <Card>
          <CardContent className="py-4">
            <LanguageForm onDone={() => setEditingId(null)} />
          </CardContent>
        </Card>
      ) : (
        <Button variant="outline" onClick={() => setEditingId("new")}>
          <Plus className="size-4" /> Agregar idioma
        </Button>
      )}
    </div>
  );
}

function LanguageForm({
  language,
  onDone,
}: {
  language?: Language;
  onDone: () => void;
}) {
  const [pending, startTransition] = useTransition();

  function action(formData: FormData) {
    startTransition(async () => {
      await upsertLanguage(formData);
      toast.success(language ? "Idioma actualizado" : "Idioma agregado");
      onDone();
    });
  }

  return (
    <form action={action} className="space-y-4">
      {language && <input type="hidden" name="id" value={language.id} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Idioma</Label>
          <Input id="name" name="name" defaultValue={language?.name} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="level">Nivel</Label>
          <Input
            id="level"
            name="level"
            placeholder="Nativo, B2, Intermedio..."
            defaultValue={language?.level}
          />
        </div>
      </div>

      <div className="flex gap-2">
        <Button type="submit" disabled={pending}>
          {pending ? "Guardando..." : "Guardar"}
        </Button>
        <Button type="button" variant="ghost" onClick={onDone}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
