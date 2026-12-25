"use client";

import { useActionState, useEffect, useRef } from "react";
import { motion, useAnimationControls } from "framer-motion";
import { login } from "@/app/actions/auth";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function LoginForm({ next }: { next: string }) {
  const [state, formAction, pending] = useActionState(login, undefined);
  const controls = useAnimationControls();
  const lastError = useRef<string | undefined>(undefined);

  useEffect(() => {
    if (state?.error && state.error !== lastError.current) {
      controls.start({
        x: [0, -8, 8, -6, 6, 0],
        transition: { duration: 0.4, ease: "easeInOut" },
      });
    }
    lastError.current = state?.error;
  }, [state?.error, controls]);

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="next" value={next} />
      <motion.div animate={controls} className="space-y-2">
        <Label htmlFor="password">Clave</Label>
        <Input
          id="password"
          name="password"
          type="password"
          autoFocus
          required
          placeholder="••••••••"
          aria-invalid={Boolean(state?.error)}
        />
      </motion.div>
      {state?.error && (
        <motion.p
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="text-sm text-destructive"
        >
          {state.error}
        </motion.p>
      )}
      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "Entrando..." : "Entrar"}
        {!pending && <ArrowRight className="size-4" />}
      </Button>
    </form>
  );
}
