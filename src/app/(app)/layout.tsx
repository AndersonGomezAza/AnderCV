import { AppSidebar } from "@/components/app-sidebar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <main className="relative flex-1 overflow-x-hidden">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-80 opacity-[0.07]"
          style={{
            background:
              "radial-gradient(ellipse 60% 100% at 50% 0%, var(--color-primary), transparent)",
          }}
        />
        <div className="relative mx-auto max-w-5xl px-6 py-8 md:px-10">
          {children}
        </div>
      </main>
    </div>
  );
}
