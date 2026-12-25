"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { PROFILE_ID } from "@/lib/data";

export async function createJobApplication(formData: FormData) {
  const title = String(formData.get("title") ?? "");
  const company = String(formData.get("company") ?? "");
  const sourceUrl = String(formData.get("sourceUrl") ?? "");
  const description = String(formData.get("description") ?? "");

  const jobApplication = await prisma.jobApplication.create({
    data: { title, company, sourceUrl, description, profileId: PROFILE_ID },
  });

  revalidatePath("/ofertas");
  redirect(`/ofertas/${jobApplication.id}`);
}

export async function deleteJobApplication(id: string) {
  await prisma.jobApplication.delete({ where: { id } });
  revalidatePath("/ofertas");
  redirect("/ofertas");
}
