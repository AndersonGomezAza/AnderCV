import { Sparkles } from "lucide-react";
import { FadeIn } from "@/components/motion";
import { LoginForm } from "./login-form";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const configured = Boolean(process.env.APP_PASSWORD);

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background p-4">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.1]"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 50% 20%, var(--color-primary), transparent)",
        }}
      />
      <div className="bg-grain pointer-events-none absolute inset-0 opacity-[0.03]" />

      <FadeIn className="relative w-full max-w-sm">
        <div className="space-y-6 rounded-2xl border bg-card p-8 shadow-soft-lg">
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-soft">
              <Sparkles className="size-5" strokeWidth={2.25} />
            </div>
            <div>
              <h1 className="text-xl font-semibold tracking-tight">AnderCV</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Ingresa tu clave para entrar a tu hoja de vida.
              </p>
            </div>
          </div>

          {!configured ? (
            <p className="rounded-lg bg-amber-100 p-3 text-sm text-amber-900 dark:bg-amber-950 dark:text-amber-200">
              No has configurado <code>APP_PASSWORD</code> todavia. Agregalo en tu
              archivo <code>.env</code> para proteger esta app.
            </p>
          ) : (
            <LoginForm next={next ?? "/"} />
          )}
        </div>
      </FadeIn>
    </div>
  );
}
