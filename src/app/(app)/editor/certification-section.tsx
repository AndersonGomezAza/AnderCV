"use client";

import { useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
import { Stagger, StaggerItem, EASE_OUT } from "@/components/motion";
import { Plus, Award } from "lucide-react";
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
    <Stagger className="space-y-4">
      {certifications.map((cert, index) => (
        <StaggerItem key={cert.id}>
          <Card className="shadow-soft transition-shadow duration-200 hover:shadow-soft-lg">
            <CardContent className="py-4">
              <AnimatePresence mode="wait" initial={false}>
                {editingId === cert.id ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                  >
                    <CertificationForm
                      certification={cert}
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
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                        <Award className="size-4" />
                      </span>
                      <div>
                        <p className="font-medium">{cert.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {cert.issuer}
                          {cert.year ? ` · ${cert.year}` : ""}
                        </p>
                      </div>
                    </div>
                    <ItemActions
                      id={cert.id}
                      index={index}
                      total={certifications.length}
                      onEdit={() => setEditingId(cert.id)}
                      onDelete={() => deleteCertification(cert.id)}
                      onMove={(dir) => moveCertification(cert.id, dir)}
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
                <CertificationForm onDone={() => setEditingId(null)} />
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div key="add-button" exit={{ opacity: 0 }}>
            <Button variant="outline" onClick={() => setEditingId("new")}>
              <Plus className="size-4" /> Agregar certificacion
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </Stagger>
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
