"use client";

import { useTransition } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { deleteJobApplication } from "@/app/actions/jobs";

export function DeleteJobButton({ jobApplicationId }: { jobApplicationId: string }) {
  const [pending, startTransition] = useTransition();

  return (
    <Button
      variant="ghost"
      size="icon"
      disabled={pending}
      onClick={() => {
        if (confirm("¿Eliminar esta oferta y sus versiones generadas?")) {
          startTransition(() => deleteJobApplication(jobApplicationId));
        }
      }}
    >
      <Trash2 className="size-4 text-destructive" />
    </Button>
  );
}
