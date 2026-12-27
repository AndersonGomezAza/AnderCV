"use client";

import { useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { upsertEducation, deleteEducation, moveEducation } from "@/app/actions/cv";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";
import { Stagger, StaggerItem, EASE_OUT } from "@/components/motion";
import { Plus } from "lucide-react";
import { ItemActions } from "./experience-section";
import type { Profile } from "@/lib/data";

type Education = Profile["educations"][number];

export function EducationSection({ educations }: { educations: Education[] }) {
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <Stagger className="space-y-4">
      {educations.map((edu, index) => (
        <StaggerItem key={edu.id}>
          <Card className="shadow-soft transition-shadow duration-200 hover:shadow-soft-lg">
            <CardContent className="py-4">
              <AnimatePresence mode="wait" initial={false}>
                {editingId === edu.id ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                  >
                    <EducationForm education={edu} onDone={() => setEditingId(null)} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="view"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                    className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4"
                  >
                    <div>
                      <p className="font-medium">{edu.degree}</p>
                      <p className="text-sm text-muted-foreground">
                        {edu.institution} · {edu.startYear} —{" "}
                        {edu.inProgress ? (
                          <span className="font-medium text-primary">En curso</span>
                        ) : (
                          edu.endYear
                        )}
                      </p>
                    </div>
                    <ItemActions
                      id={edu.id}
                      index={index}
                      total={educations.length}
                      onEdit={() => setEditingId(edu.id)}
                      onDelete={() => deleteEducation(edu.id)}
                      onMove={(dir) => moveEducation(edu.id, dir)}
                    />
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
                <EducationForm onDone={() => setEditingId(null)} />
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div key="add-button" exit={{ opacity: 0 }}>
            <Button variant="outline" onClick={() => setEditingId("new")}>
              <Plus className="size-4" /> Agregar estudio
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </Stagger>
  );
}

function EducationForm({
  education,
  onDone,
}: {
  education?: Education;
  onDone: () => void;
}) {
  const [pending, startTransition] = useTransition();
  const [inProgress, setInProgress] = useState(education?.inProgress ?? false);

  function action(formData: FormData) {
    startTransition(async () => {
      await upsertEducation(formData);
      toast.success(education ? "Estudio actualizado" : "Estudio agregado");
      onDone();
    });
  }

  return (
    <form action={action} className="space-y-4">
      {education && <input type="hidden" name="id" value={education.id} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="degree">Titulo / programa</Label>
          <Input id="degree" name="degree" defaultValue={education?.degree} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="institution">Institucion</Label>
          <Input
            id="institution"
            name="institution"
            defaultValue={education?.institution}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="location">Ubicacion</Label>
          <Input id="location" name="location" defaultValue={education?.location} />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-2">
            <Label htmlFor="startYear">Inicio</Label>
            <Input
              id="startYear"
              name="startYear"
              placeholder="2024"
              defaultValue={education?.startYear}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="endYear">Fin</Label>
            <Input
              id="endYear"
              name="endYear"
              placeholder="2026"
              defaultValue={education?.endYear}
              disabled={inProgress}
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Switch
          id="inProgress"
          name="inProgress"
          checked={inProgress}
          onCheckedChange={setInProgress}
        />
        <Label htmlFor="inProgress">En curso</Label>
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
