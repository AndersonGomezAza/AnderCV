"use client";

import { useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { upsertSkillGroup, deleteSkillGroup, moveSkillGroup } from "@/app/actions/cv";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Stagger, StaggerItem, EASE_OUT } from "@/components/motion";
import { Plus } from "lucide-react";
import { ItemActions } from "./experience-section";
import type { Profile } from "@/lib/data";

type SkillGroup = Profile["skillGroups"][number];

export function SkillsSection({ skillGroups }: { skillGroups: SkillGroup[] }) {
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <Stagger className="space-y-4">
      {skillGroups.map((group, index) => (
        <StaggerItem key={group.id}>
          <Card className="shadow-soft transition-shadow duration-200 hover:shadow-soft-lg">
            <CardContent className="py-4">
              <AnimatePresence mode="wait" initial={false}>
                {editingId === group.id ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                  >
                    <SkillGroupForm group={group} onDone={() => setEditingId(null)} />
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
                      <p className="font-medium">{group.category}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <Badge
                            key={item}
                            variant="secondary"
                            className="transition-colors hover:bg-accent hover:text-accent-foreground"
                          >
                            {item}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <ItemActions
                      id={group.id}
                      index={index}
                      total={skillGroups.length}
                      onEdit={() => setEditingId(group.id)}
                      onDelete={() => deleteSkillGroup(group.id)}
                      onMove={(dir) => moveSkillGroup(group.id, dir)}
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
                <SkillGroupForm onDone={() => setEditingId(null)} />
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div key="add-button" exit={{ opacity: 0 }}>
            <Button variant="outline" onClick={() => setEditingId("new")}>
              <Plus className="size-4" /> Agregar grupo de habilidades
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </Stagger>
  );
}

function SkillGroupForm({
  group,
  onDone,
}: {
  group?: SkillGroup;
  onDone: () => void;
}) {
  const [pending, startTransition] = useTransition();

  function action(formData: FormData) {
    startTransition(async () => {
      await upsertSkillGroup(formData);
      toast.success(group ? "Grupo actualizado" : "Grupo agregado");
      onDone();
    });
  }

  return (
    <form action={action} className="space-y-4">
      {group && <input type="hidden" name="id" value={group.id} />}
      <div className="space-y-2">
        <Label htmlFor="category">Categoria</Label>
        <Input
          id="category"
          name="category"
          placeholder="Ej. Lenguajes de Programacion"
          defaultValue={group?.category}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="items">Habilidades (separadas por coma)</Label>
        <Input
          id="items"
          name="items"
          placeholder="Java, TypeScript, Python"
          defaultValue={group?.items.join(", ")}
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
