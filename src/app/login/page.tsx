import { LoginForm } from "./login-form";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const configured = Boolean(process.env.APP_PASSWORD);

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 p-4">
      <div className="w-full max-w-sm space-y-6 rounded-xl border bg-background p-8 shadow-sm">
        <div className="space-y-1 text-center">
          <h1 className="text-xl font-semibold tracking-tight">AnderCV</h1>
          <p className="text-sm text-muted-foreground">
            Ingresa tu clave para entrar a tu hoja de vida.
          </p>
        </div>

        {!configured ? (
          <p className="rounded-md bg-amber-100 p-3 text-sm text-amber-900 dark:bg-amber-950 dark:text-amber-200">
            No has configurado <code>APP_PASSWORD</code> todavia. Agregalo en tu
            archivo <code>.env</code> para proteger esta app.
          </p>
        ) : (
          <LoginForm next={next ?? "/"} />
        )}
      </div>
    </div>
  );
}
