"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { updateBasics } from "@/app/actions/cv";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Save } from "lucide-react";
import type { Profile } from "@/lib/data";

export function BasicsForm({ profile }: { profile: Profile }) {
  const [pending, startTransition] = useTransition();

  function action(formData: FormData) {
    startTransition(async () => {
      await updateBasics(formData);
      toast.success("Perfil actualizado");
    });
  }

  return (
    <Card className="shadow-soft">
      <CardContent className="py-5">
        <form action={action} className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Nombre completo"
              name="fullName"
              defaultValue={profile.fullName}
              required
            />
            <Field
              label="Titulo profesional"
              name="headline"
              defaultValue={profile.headline}
              placeholder="Ej. Ingeniero de Software FullStack"
            />
            <Field label="Email" name="email" type="email" defaultValue={profile.email} />
            <Field label="Telefono" name="phone" defaultValue={profile.phone} />
            <Field label="Ubicacion" name="location" defaultValue={profile.location} />
            <Field label="LinkedIn" name="linkedin" defaultValue={profile.linkedin} />
            <Field label="GitHub" name="github" defaultValue={profile.github} />
            <Field label="Sitio web" name="website" defaultValue={profile.website} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="summary">Perfil profesional (resumen)</Label>
            <Textarea
              id="summary"
              name="summary"
              rows={5}
              defaultValue={profile.summary}
              placeholder="2-4 lineas resumiendo tu experiencia, especialidad y fortalezas clave."
            />
          </div>

          <Button type="submit" disabled={pending}>
            {pending ? (
              "Guardando..."
            ) : (
              <>
                <Save className="size-4" /> Guardar perfil
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function Field({
  label,
  name,
  defaultValue,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        name={name}
        type={type}
        defaultValue={defaultValue}
        placeholder={placeholder}
        required={required}
      />
    </div>
  );
}
