"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { PROFILE_ID } from "@/lib/data";

const EDITOR_PATH = "/editor";

function linesToBullets(raw: FormDataEntryValue | null): string[] {
  return String(raw ?? "")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
}

function listToItems(raw: FormDataEntryValue | null): string[] {
  return String(raw ?? "")
    .split(/[,\n]/)
    .map((l) => l.trim())
    .filter(Boolean);
}

async function nextOrder(count: () => Promise<number>) {
  return count();
}

// ---------- Perfil basico ----------

const basicsSchema = z.object({
  fullName: z.string().min(1),
  headline: z.string().default(""),
  email: z.string().default(""),
  phone: z.string().default(""),
  location: z.string().default(""),
  linkedin: z.string().default(""),
  github: z.string().default(""),
  website: z.string().default(""),
  summary: z.string().default(""),
});

export async function updateBasics(formData: FormData) {
  const data = basicsSchema.parse({
    fullName: formData.get("fullName"),
    headline: formData.get("headline"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    location: formData.get("location"),
    linkedin: formData.get("linkedin"),
    github: formData.get("github"),
    website: formData.get("website"),
    summary: formData.get("summary"),
  });

  await prisma.profile.upsert({
    where: { id: PROFILE_ID },
    update: data,
    create: { id: PROFILE_ID, ...data },
  });

  revalidatePath(EDITOR_PATH);
}

// ---------- Experiencia ----------

export async function upsertExperience(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const current = formData.get("current") === "on";
  const payload = {
    company: String(formData.get("company") ?? ""),
    role: String(formData.get("role") ?? ""),
    location: String(formData.get("location") ?? ""),
    startDate: String(formData.get("startDate") ?? ""),
    endDate: current ? "" : String(formData.get("endDate") ?? ""),
    current,
    bullets: linesToBullets(formData.get("bullets")),
  };

  if (id) {
    await prisma.experience.update({ where: { id }, data: payload });
  } else {
    const order = await nextOrder(() =>
      prisma.experience.count({ where: { profileId: PROFILE_ID } })
    );
    await prisma.experience.create({
      data: { ...payload, order, profileId: PROFILE_ID },
    });
  }

  revalidatePath(EDITOR_PATH);
}

export async function deleteExperience(id: string) {
  await prisma.experience.delete({ where: { id } });
  revalidatePath(EDITOR_PATH);
}

export async function moveExperience(id: string, direction: "up" | "down") {
  await swapOrder("experience", id, direction);
  revalidatePath(EDITOR_PATH);
}

// ---------- Educacion ----------

export async function upsertEducation(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const inProgress = formData.get("inProgress") === "on";
  const payload = {
    institution: String(formData.get("institution") ?? ""),
    degree: String(formData.get("degree") ?? ""),
    location: String(formData.get("location") ?? ""),
    startYear: String(formData.get("startYear") ?? ""),
    endYear: inProgress ? "" : String(formData.get("endYear") ?? ""),
    inProgress,
  };

  if (id) {
    await prisma.education.update({ where: { id }, data: payload });
  } else {
    const order = await nextOrder(() =>
      prisma.education.count({ where: { profileId: PROFILE_ID } })
    );
    await prisma.education.create({
      data: { ...payload, order, profileId: PROFILE_ID },
    });
  }

  revalidatePath(EDITOR_PATH);
}

export async function deleteEducation(id: string) {
  await prisma.education.delete({ where: { id } });
  revalidatePath(EDITOR_PATH);
}

export async function moveEducation(id: string, direction: "up" | "down") {
  await swapOrder("education", id, direction);
  revalidatePath(EDITOR_PATH);
}

// ---------- Certificaciones ----------

export async function upsertCertification(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const payload = {
    name: String(formData.get("name") ?? ""),
    issuer: String(formData.get("issuer") ?? ""),
    year: String(formData.get("year") ?? ""),
  };

  if (id) {
    await prisma.certification.update({ where: { id }, data: payload });
  } else {
    const order = await nextOrder(() =>
      prisma.certification.count({ where: { profileId: PROFILE_ID } })
    );
    await prisma.certification.create({
      data: { ...payload, order, profileId: PROFILE_ID },
    });
  }

  revalidatePath(EDITOR_PATH);
}

export async function deleteCertification(id: string) {
  await prisma.certification.delete({ where: { id } });
  revalidatePath(EDITOR_PATH);
}

export async function moveCertification(id: string, direction: "up" | "down") {
  await swapOrder("certification", id, direction);
  revalidatePath(EDITOR_PATH);
}

// ---------- Habilidades (agrupadas) ----------

export async function upsertSkillGroup(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const payload = {
    category: String(formData.get("category") ?? ""),
    items: listToItems(formData.get("items")),
  };

  if (id) {
    await prisma.skillGroup.update({ where: { id }, data: payload });
  } else {
    const order = await nextOrder(() =>
      prisma.skillGroup.count({ where: { profileId: PROFILE_ID } })
    );
    await prisma.skillGroup.create({
      data: { ...payload, order, profileId: PROFILE_ID },
    });
  }

  revalidatePath(EDITOR_PATH);
}

export async function deleteSkillGroup(id: string) {
  await prisma.skillGroup.delete({ where: { id } });
  revalidatePath(EDITOR_PATH);
}

export async function moveSkillGroup(id: string, direction: "up" | "down") {
  await swapOrder("skillGroup", id, direction);
  revalidatePath(EDITOR_PATH);
}

// ---------- Idiomas ----------

export async function upsertLanguage(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const payload = {
    name: String(formData.get("name") ?? ""),
    level: String(formData.get("level") ?? ""),
  };

  if (id) {
    await prisma.language.update({ where: { id }, data: payload });
  } else {
    const order = await nextOrder(() =>
      prisma.language.count({ where: { profileId: PROFILE_ID } })
    );
    await prisma.language.create({
      data: { ...payload, order, profileId: PROFILE_ID },
    });
  }

  revalidatePath(EDITOR_PATH);
}

export async function deleteLanguage(id: string) {
  await prisma.language.delete({ where: { id } });
  revalidatePath(EDITOR_PATH);
}

// ---------- Helper generico de reordenamiento ----------

const ORDERABLE_MODELS = [
  "experience",
  "education",
  "certification",
  "skillGroup",
] as const;
type OrderableModel = (typeof ORDERABLE_MODELS)[number];

async function swapOrder(model: OrderableModel, id: string, direction: "up" | "down") {
  const delegate = prisma[model] as unknown as {
    findMany: (args: {
      where: { profileId: string };
      orderBy: { order: "asc" };
    }) => Promise<{ id: string; order: number }[]>;
    update: (args: {
      where: { id: string };
      data: { order: number };
    }) => Promise<unknown>;
  };

  const items = await delegate.findMany({
    where: { profileId: PROFILE_ID },
    orderBy: { order: "asc" },
  });
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) return;
  const swapIndex = direction === "up" ? index - 1 : index + 1;
  if (swapIndex < 0 || swapIndex >= items.length) return;

  const a = items[index];
  const b = items[swapIndex];

  await delegate.update({ where: { id: a.id }, data: { order: b.order } });
  await delegate.update({ where: { id: b.id }, data: { order: a.order } });
}
