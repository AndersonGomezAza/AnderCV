import { AppSidebar } from "@/components/app-sidebar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-aurora relative flex min-h-screen w-full bg-background">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black,transparent_75%)]" />
      <AppSidebar />
      <main className="relative flex-1 overflow-x-hidden">
        <div className="relative mx-auto max-w-5xl px-6 py-8 md:px-10">
          {children}
        </div>
      </main>
    </div>
  );
}
