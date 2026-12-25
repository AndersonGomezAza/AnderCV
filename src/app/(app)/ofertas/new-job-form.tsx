"use client";

import { useTransition } from "react";
import { createJobApplication } from "@/app/actions/jobs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export function NewJobForm() {
  const [pending, startTransition] = useTransition();

  function action(formData: FormData) {
    startTransition(() => {
      createJobApplication(formData);
    });
  }

  return (
    <form action={action} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="title">Cargo</Label>
          <Input
            id="title"
            name="title"
            placeholder="Ej. Backend Developer"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="company">Empresa</Label>
          <Input id="company" name="company" placeholder="Ej. Mercado Libre" />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="sourceUrl">Link de la oferta (opcional)</Label>
          <Input id="sourceUrl" name="sourceUrl" placeholder="https://..." />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Descripcion completa de la oferta</Label>
        <Textarea
          id="description"
          name="description"
          rows={8}
          required
          placeholder="Pega aqui el texto completo de la oferta de empleo (requisitos, responsabilidades, habilidades)."
        />
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? (
          "Guardando..."
        ) : (
          <>
            <Plus className="size-4" /> Guardar oferta
          </>
        )}
      </Button>
    </form>
  );
}
