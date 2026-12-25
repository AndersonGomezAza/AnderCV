"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { upsertSkillGroup, deleteSkillGroup, moveSkillGroup } from "@/app/actions/cv";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { ItemActions } from "./experience-section";
import type { Profile } from "@/lib/data";

type SkillGroup = Profile["skillGroups"][number];

export function SkillsSection({ skillGroups }: { skillGroups: SkillGroup[] }) {
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      {skillGroups.map((group, index) => (
        <Card key={group.id}>
          <CardContent className="py-4">
            {editingId === group.id ? (
              <SkillGroupForm group={group} onDone={() => setEditingId(null)} />
            ) : (
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium">{group.category}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <Badge key={item} variant="secondary">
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
              </div>
            )}
          </CardContent>
        </Card>
      ))}

      {editingId === "new" ? (
        <Card>
          <CardContent className="py-4">
            <SkillGroupForm onDone={() => setEditingId(null)} />
          </CardContent>
        </Card>
      ) : (
        <Button variant="outline" onClick={() => setEditingId("new")}>
          <Plus className="size-4" /> Agregar grupo de habilidades
        </Button>
      )}
    </div>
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
