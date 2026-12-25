"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import {
  upsertCertification,
  deleteCertification,
  moveCertification,
} from "@/app/actions/cv";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { ItemActions } from "./experience-section";
import type { Profile } from "@/lib/data";

type Certification = Profile["certifications"][number];

export function CertificationSection({
  certifications,
}: {
  certifications: Certification[];
}) {
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      {certifications.map((cert, index) => (
        <Card key={cert.id}>
          <CardContent className="py-4">
            {editingId === cert.id ? (
              <CertificationForm
                certification={cert}
                onDone={() => setEditingId(null)}
              />
            ) : (
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium">{cert.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {cert.issuer}
                    {cert.year ? ` · ${cert.year}` : ""}
                  </p>
                </div>
                <ItemActions
                  id={cert.id}
                  index={index}
                  total={certifications.length}
                  onEdit={() => setEditingId(cert.id)}
                  onDelete={() => deleteCertification(cert.id)}
                  onMove={(dir) => moveCertification(cert.id, dir)}
                />
              </div>
            )}
          </CardContent>
        </Card>
      ))}

      {editingId === "new" ? (
        <Card>
          <CardContent className="py-4">
            <CertificationForm onDone={() => setEditingId(null)} />
          </CardContent>
        </Card>
      ) : (
        <Button variant="outline" onClick={() => setEditingId("new")}>
          <Plus className="size-4" /> Agregar certificacion
        </Button>
      )}
    </div>
  );
}

function CertificationForm({
  certification,
  onDone,
}: {
  certification?: Certification;
  onDone: () => void;
}) {
  const [pending, startTransition] = useTransition();

  function action(formData: FormData) {
    startTransition(async () => {
      await upsertCertification(formData);
      toast.success(certification ? "Certificacion actualizada" : "Certificacion agregada");
      onDone();
    });
  }

  return (
    <form action={action} className="space-y-4">
      {certification && <input type="hidden" name="id" value={certification.id} />}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="name">Nombre</Label>
          <Input id="name" name="name" defaultValue={certification?.name} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="year">Año</Label>
          <Input id="year" name="year" defaultValue={certification?.year} />
        </div>
        <div className="space-y-2 sm:col-span-3">
          <Label htmlFor="issuer">Entidad que certifica</Label>
          <Input id="issuer" name="issuer" defaultValue={certification?.issuer} />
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
