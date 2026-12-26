import { AppSidebar } from "@/components/app-sidebar";
import { getProfile } from "@/lib/data";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const profile = await getProfile();

  return (
    <div className="bg-aurora relative min-h-screen w-full bg-background">
      <div className="bg-grid pointer-events-none fixed inset-0 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black,transparent_75%)]" />
      <AppSidebar userName={profile.fullName} />
      <main className="relative min-h-screen pl-72">
        <div className="relative mx-auto max-w-5xl px-6 py-8 md:px-10">
          {children}
        </div>
      </main>
    </div>
  );
}
