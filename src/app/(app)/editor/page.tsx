import { getProfile } from "@/lib/data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BasicsForm } from "./basics-form";
import { ExperienceSection } from "./experience-section";
import { EducationSection } from "./education-section";
import { CertificationSection } from "./certification-section";
import { SkillsSection } from "./skills-section";
import { LanguagesSection } from "./languages-section";

export const dynamic = "force-dynamic";

export default async function EditorPage() {
  const profile = await getProfile();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Editor de CV</h1>
        <p className="mt-1 text-muted-foreground">
          Esta es tu hoja de vida maestra. Los cambios se guardan al instante.
        </p>
      </div>

      <Tabs defaultValue="perfil">
        <TabsList className="flex-wrap">
          <TabsTrigger value="perfil">Perfil</TabsTrigger>
          <TabsTrigger value="experiencia">Experiencia</TabsTrigger>
          <TabsTrigger value="educacion">Educacion</TabsTrigger>
          <TabsTrigger value="habilidades">Habilidades</TabsTrigger>
          <TabsTrigger value="certificaciones">Certificaciones</TabsTrigger>
          <TabsTrigger value="idiomas">Idiomas</TabsTrigger>
        </TabsList>

        <TabsContent value="perfil" className="mt-6">
          <BasicsForm profile={profile} />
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
