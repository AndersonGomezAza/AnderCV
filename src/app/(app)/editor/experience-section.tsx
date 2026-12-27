"use client";

import { useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import {
  upsertExperience,
  deleteExperience,
  moveExperience,
} from "@/app/actions/cv";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";
import { Stagger, StaggerItem, EASE_OUT } from "@/components/motion";
import { ChevronUp, ChevronDown, Pencil, Trash2, Plus } from "lucide-react";
import type { Profile } from "@/lib/data";

type Experience = Profile["experiences"][number];

export function ExperienceSection({ experiences }: { experiences: Experience[] }) {
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <Stagger className="space-y-4">
      {experiences.map((exp, index) => (
        <StaggerItem key={exp.id}>
          <Card className="shadow-soft transition-shadow duration-200 hover:shadow-soft-lg">
            <CardContent className="py-4">
              <AnimatePresence mode="wait" initial={false}>
                {editingId === exp.id ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                  >
                    <ExperienceForm
                      experience={exp}
                      onDone={() => setEditingId(null)}
                    />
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
                      <p className="font-medium">
                        {exp.role} <span className="text-muted-foreground">·</span>{" "}
                        {exp.company}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {exp.location} · {exp.startDate} —{" "}
                        {exp.current ? (
                          <span className="font-medium text-primary">Actualidad</span>
                        ) : (
                          exp.endDate
                        )}
                      </p>
                      {exp.bullets.length > 0 && (
                        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                          {exp.bullets.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <ItemActions
                      id={exp.id}
                      index={index}
                      total={experiences.length}
                      onEdit={() => setEditingId(exp.id)}
                      onDelete={() => deleteExperience(exp.id)}
                      onMove={(dir) => moveExperience(exp.id, dir)}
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
            initial={{ opacity: 0, y: -6, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -6, height: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
          >
            <Card className="shadow-soft">
              <CardContent className="py-4">
                <ExperienceForm onDone={() => setEditingId(null)} />
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div key="add-button" exit={{ opacity: 0 }}>
            <Button variant="outline" onClick={() => setEditingId("new")}>
              <Plus className="size-4" /> Agregar experiencia
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </Stagger>
  );
}

function ExperienceForm({
  experience,
  onDone,
}: {
  experience?: Experience;
  onDone: () => void;
}) {
  const [pending, startTransition] = useTransition();
  const [current, setCurrent] = useState(experience?.current ?? false);

  function action(formData: FormData) {
    startTransition(async () => {
      await upsertExperience(formData);
      toast.success(experience ? "Experiencia actualizada" : "Experiencia agregada");
      onDone();
    });
  }

  return (
    <form action={action} className="space-y-4">
      {experience && <input type="hidden" name="id" value={experience.id} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="company">Empresa</Label>
          <Input id="company" name="company" defaultValue={experience?.company} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="role">Cargo</Label>
          <Input id="role" name="role" defaultValue={experience?.role} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="location">Ubicacion</Label>
          <Input id="location" name="location" defaultValue={experience?.location} />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-2">
            <Label htmlFor="startDate">Inicio</Label>
            <Input
              id="startDate"
              name="startDate"
              placeholder="Julio 2025"
              defaultValue={experience?.startDate}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="endDate">Fin</Label>
            <Input
              id="endDate"
              name="endDate"
              placeholder="Diciembre 2025"
              defaultValue={experience?.endDate}
              disabled={current}
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Switch
          id="current"
          name="current"
          checked={current}
          onCheckedChange={setCurrent}
        />
        <Label htmlFor="current">Trabajo actual</Label>
      </div>

      <div className="space-y-2">
        <Label htmlFor="bullets">Logros y responsabilidades (una por linea)</Label>
        <Textarea
          id="bullets"
          name="bullets"
          rows={5}
          defaultValue={experience?.bullets.join("\n")}
          placeholder={"Diseñe e implemente...\nLidere el equipo de..."}
        />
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

export function ItemActions({
  index,
  total,
  onEdit,
  onDelete,
  onMove,
}: {
  id: string;
  index: number;
  total: number;
  onEdit: () => void;
  onDelete: () => void | Promise<void>;
  onMove: (direction: "up" | "down") => void | Promise<void>;
}) {
  const [, startTransition] = useTransition();

  return (
    <div className="flex shrink-0 items-center gap-0.5">
      <Button
        type="button"
        size="icon"
        variant="ghost"
        disabled={index === 0}
        onClick={() => startTransition(() => onMove("up"))}
      >
        <ChevronUp className="size-4" />
      </Button>
      <Button
        type="button"
        size="icon"
        variant="ghost"
        disabled={index === total - 1}
        onClick={() => startTransition(() => onMove("down"))}
      >
        <ChevronDown className="size-4" />
      </Button>
      <Button
        type="button"
        size="icon"
        variant="ghost"
        className="hover:bg-accent hover:text-accent-foreground"
        onClick={onEdit}
      >
        <Pencil className="size-4" />
      </Button>
      <Button
        type="button"
        size="icon"
        variant="ghost"
        className="hover:bg-destructive/10"
        onClick={() => {
          if (confirm("¿Eliminar este elemento?")) {
            startTransition(() => onDelete());
          }
        }}
      >
        <Trash2 className="size-4 text-destructive" />
      </Button>
    </div>
  );
}
