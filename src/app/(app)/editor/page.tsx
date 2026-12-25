import { getProfile } from "@/lib/data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FadeIn } from "@/components/motion";
import { BasicsForm } from "./basics-form";
import { ExperienceSection } from "./experience-section";
import { EducationSection } from "./education-section";
import { CertificationSection } from "./certification-section";
import { SkillsSection } from "./skills-section";
import { LanguagesSection } from "./languages-section";
import {
  User,
  Briefcase,
  GraduationCap,
  Layers,
  Award,
  Languages as LanguagesIcon,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function EditorPage() {
  const profile = await getProfile();

  return (
    <div className="space-y-6">
      <FadeIn>
        <h1 className="text-2xl font-semibold tracking-tight">Editor de CV</h1>
        <p className="mt-1 text-muted-foreground">
          Esta es tu hoja de vida maestra. Los cambios se guardan al instante.
        </p>
      </FadeIn>

      <Tabs defaultValue="perfil">
        <TabsList className="h-auto flex-wrap bg-muted/70 p-1">
          <TabsTrigger value="perfil">
            <User className="size-4" /> Perfil
          </TabsTrigger>
          <TabsTrigger value="experiencia">
            <Briefcase className="size-4" /> Experiencia
          </TabsTrigger>
          <TabsTrigger value="educacion">
            <GraduationCap className="size-4" /> Educacion
          </TabsTrigger>
          <TabsTrigger value="habilidades">
            <Layers className="size-4" /> Habilidades
          </TabsTrigger>
          <TabsTrigger value="certificaciones">
            <Award className="size-4" /> Certificaciones
          </TabsTrigger>
          <TabsTrigger value="idiomas">
            <LanguagesIcon className="size-4" /> Idiomas
          </TabsTrigger>
        </TabsList>

        <TabsContent value="perfil" className="mt-6">
          <FadeIn>
            <BasicsForm profile={profile} />
          </FadeIn>
        </TabsContent>
        <TabsContent value="experiencia" className="mt-6">
          <ExperienceSection experiences={profile.experiences} />
        </TabsContent>
        <TabsContent value="educacion" className="mt-6">
          <EducationSection educations={profile.educations} />
        </TabsContent>
        <TabsContent value="habilidades" className="mt-6">
          <SkillsSection skillGroups={profile.skillGroups} />
        </TabsContent>
        <TabsContent value="certificaciones" className="mt-6">
          <CertificationSection certifications={profile.certifications} />
        </TabsContent>
        <TabsContent value="idiomas" className="mt-6">
          <LanguagesSection languages={profile.languages} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
