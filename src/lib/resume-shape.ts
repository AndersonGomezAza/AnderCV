import { z } from "zod";
import type { Profile } from "@/lib/data";

export type ResumeExperience = {
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bullets: string[];
};

export type ResumeEducation = {
  institution: string;
  degree: string;
  location: string;
  startYear: string;
  endYear: string;
  inProgress: boolean;
};

export type ResumeCertification = {
  name: string;
  issuer: string;
  year: string;
};

export type ResumeSkillGroup = {
  category: string;
  items: string[];
};

export type ResumeLanguage = {
  name: string;
  level: string;
};

export type ResumeData = {
  fullName: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  website: string;
  summary: string;
  experiences: ResumeExperience[];
  educations: ResumeEducation[];
  certifications: ResumeCertification[];
  skillGroups: ResumeSkillGroup[];
  languages: ResumeLanguage[];
};

export function profileToResumeData(profile: Profile): ResumeData {
  return {
    fullName: profile.fullName,
    headline: profile.headline,
    email: profile.email,
    phone: profile.phone,
    location: profile.location,
    linkedin: profile.linkedin,
    github: profile.github,
    website: profile.website,
    summary: profile.summary,
    experiences: profile.experiences.map((e) => ({
      company: e.company,
      role: e.role,
      location: e.location,
      startDate: e.startDate,
      endDate: e.endDate,
      current: e.current,
      bullets: e.bullets,
    })),
    educations: profile.educations.map((e) => ({
      institution: e.institution,
      degree: e.degree,
      location: e.location,
      startYear: e.startYear,
      endYear: e.endYear,
      inProgress: e.inProgress,
    })),
    certifications: profile.certifications.map((c) => ({
      name: c.name,
      issuer: c.issuer,
      year: c.year,
    })),
    skillGroups: profile.skillGroups.map((s) => ({
      category: s.category,
      items: s.items,
    })),
    languages: profile.languages.map((l) => ({ name: l.name, level: l.level })),
  };
}

// ---------- Resultado de la adaptacion por IA ----------

export const tailoredContentSchema = z.object({
  summary: z.string(),
  experiences: z.array(
    z.object({
      company: z.string(),
      role: z.string(),
      location: z.string().default(""),
      startDate: z.string(),
      endDate: z.string().default(""),
      current: z.boolean().default(false),
      bullets: z.array(z.string()),
    })
  ),
  skillGroups: z.array(
    z.object({
      category: z.string(),
      items: z.array(z.string()),
    })
  ),
  atsKeywords: z.array(z.string()).default([]),
  atsScore: z.number().min(0).max(100).default(0),
  notes: z.string().default(""),
});

export type TailoredContent = z.infer<typeof tailoredContentSchema>;

export function tailoredContentToResumeData(
  profile: Profile,
  content: TailoredContent
): ResumeData {
  const base = profileToResumeData(profile);
  return {
    ...base,
    summary: content.summary || base.summary,
    experiences: content.experiences.length ? content.experiences : base.experiences,
    skillGroups: content.skillGroups.length ? content.skillGroups : base.skillGroups,
  };
}
