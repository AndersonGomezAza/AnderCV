"use client";

import { useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { upsertLanguage, deleteLanguage } from "@/app/actions/cv";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Stagger, StaggerItem, EASE_OUT } from "@/components/motion";
import { Plus, Pencil, Trash2, Languages as LanguagesIcon } from "lucide-react";
import type { Profile } from "@/lib/data";

type Language = Profile["languages"][number];

export function LanguagesSection({ languages }: { languages: Language[] }) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  return (
    <Stagger className="space-y-4">
      {languages.map((lang) => (
        <StaggerItem key={lang.id}>
          <Card className="shadow-soft transition-shadow duration-200 hover:shadow-soft-lg">
            <CardContent className="py-4">
              <AnimatePresence mode="wait" initial={false}>
                {editingId === lang.id ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                  >
                    <LanguageForm language={lang} onDone={() => setEditingId(null)} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="view"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                    className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                        <LanguagesIcon className="size-4" />
                      </span>
                      <div>
                        <p className="font-medium">{lang.name}</p>
                        <p className="text-sm text-muted-foreground">{lang.level}</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-0.5">
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        className="hover:bg-accent hover:text-accent-foreground"
                        onClick={() => setEditingId(lang.id)}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        className="hover:bg-destructive/10"
                        onClick={() => {
                          if (confirm("¿Eliminar este idioma?")) {
                            startTransition(() => deleteLanguage(lang.id));
                          }
                        }}
                      >
                        <Trash2 className="size-4 text-destructive" />
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </StaggerItem>
      ))}

      <AnimatePresence mode="wait" initial={false}>
        {editingId === "new" ? (
          <motion.div
            key="new-form"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
          >
            <Card className="shadow-soft">
              <CardContent className="py-4">
                <LanguageForm onDone={() => setEditingId(null)} />
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div key="add-button" exit={{ opacity: 0 }}>
            <Button variant="outline" onClick={() => setEditingId("new")}>
              <Plus className="size-4" /> Agregar idioma
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </Stagger>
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
