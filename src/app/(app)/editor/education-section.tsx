"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { upsertEducation, deleteEducation, moveEducation } from "@/app/actions/cv";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { ItemActions } from "./experience-section";
import type { Profile } from "@/lib/data";

type Education = Profile["educations"][number];

export function EducationSection({ educations }: { educations: Education[] }) {
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      {educations.map((edu, index) => (
        <Card key={edu.id}>
          <CardContent className="py-4">
            {editingId === edu.id ? (
              <EducationForm education={edu} onDone={() => setEditingId(null)} />
            ) : (
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium">{edu.degree}</p>
                  <p className="text-sm text-muted-foreground">
                    {edu.institution} · {edu.startYear} —{" "}
                    {edu.inProgress ? "En curso" : edu.endYear}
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
              </div>
            )}
          </CardContent>
        </Card>
      ))}

      {editingId === "new" ? (
        <Card>
          <CardContent className="py-4">
            <EducationForm onDone={() => setEditingId(null)} />
          </CardContent>
        </Card>
      ) : (
        <Button variant="outline" onClick={() => setEditingId("new")}>
          <Plus className="size-4" /> Agregar estudio
        </Button>
      )}
    </div>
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
