import { prisma } from "@/lib/prisma";

const PROFILE_ID = "main";

export async function getProfile() {
  const profile = await prisma.profile.upsert({
    where: { id: PROFILE_ID },
    update: {},
    create: { id: PROFILE_ID },
    include: {
      experiences: { orderBy: { order: "asc" } },
      educations: { orderBy: { order: "asc" } },
      certifications: { orderBy: { order: "asc" } },
      skillGroups: { orderBy: { order: "asc" } },
      languages: { orderBy: { order: "asc" } },
    },
  });
  return profile;
}

export type Profile = Awaited<ReturnType<typeof getProfile>>;

export async function getJobApplications() {
  return prisma.jobApplication.findMany({
    where: { profileId: PROFILE_ID },
    orderBy: { createdAt: "desc" },
    include: { tailoredResumes: { orderBy: { createdAt: "desc" } } },
  });
}

export async function getJobApplication(id: string) {
  return prisma.jobApplication.findUnique({
    where: { id },
    include: { tailoredResumes: { orderBy: { createdAt: "desc" } } },
  });
}

export async function getTailoredResume(id: string) {
  return prisma.tailoredResume.findUnique({
    where: { id },
    include: { jobApplication: true },
  });
}

export { PROFILE_ID };
