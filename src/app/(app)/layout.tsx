import { AppSidebar } from "@/components/app-sidebar";
import { getProfile } from "@/lib/data";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const profile = await getProfile();

  return (
    <div className="bg-aurora relative min-h-screen w-full bg-background">
      <div className="bg-grid pointer-events-none fixed inset-0 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black,transparent_75%)]" />
      <div className="bg-grain pointer-events-none fixed inset-0 opacity-[0.025]" />
      <AppSidebar userName={profile.fullName} />
      <main className="relative min-h-screen pt-14 pb-20 md:pt-0 md:pb-0 md:pl-72">
        <div className="relative mx-auto max-w-5xl px-4 py-6 sm:px-6 md:px-10 md:py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
