import Anthropic from "@anthropic-ai/sdk";
import { tailoredContentSchema, type TailoredContent } from "@/lib/resume-shape";
import type { ResumeData } from "@/lib/resume-shape";

export const AI_MODEL = process.env.ANTHROPIC_MODEL || "claude-haiku-4-5";

export function isAiEnabled() {
  return Boolean(process.env.ANTHROPIC_API_KEY);
}

const TOOL_NAME = "submit_tailored_resume";

const RESUME_TOOL_SCHEMA = {
  name: TOOL_NAME,
  description:
    "Envia la hoja de vida adaptada a la oferta de empleo, lista para exportar.",
  input_schema: {
    type: "object" as const,
    properties: {
      summary: {
        type: "string",
        description:
          "Resumen/perfil profesional (3-5 lineas) reescrito para enfatizar el encaje con la oferta.",
      },
      experiences: {
        type: "array",
        description:
          "Las mismas experiencias laborales del candidato, con los bullets reescritos para resaltar lo relevante a la oferta. No inventes empresas, cargos ni fechas nuevas.",
        items: {
          type: "object",
          properties: {
            company: { type: "string" },
            role: { type: "string" },
            location: { type: "string" },
            startDate: { type: "string" },
            endDate: { type: "string" },
            current: { type: "boolean" },
            bullets: { type: "array", items: { type: "string" } },
          },
          required: ["company", "role", "bullets"],
        },
      },
      skillGroups: {
        type: "array",
        description:
          "Grupos de habilidades reordenados/filtrados para priorizar lo que pide la oferta primero.",
        items: {
          type: "object",
          properties: {
            category: { type: "string" },
            items: { type: "array", items: { type: "string" } },
          },
          required: ["category", "items"],
        },
      },
      atsKeywords: {
        type: "array",
        items: { type: "string" },
        description: "Palabras clave de la oferta que deben aparecer en el CV para pasar un filtro ATS.",
      },
      atsScore: {
        type: "number",
        description: "Estimacion de 0 a 100 de que tan bien calza el CV adaptado con la oferta.",
      },
      notes: {
        type: "string",
        description: "Explicacion breve (2-4 lineas) de los cambios hechos y recomendaciones adicionales para el candidato.",
      },
    },
    required: ["summary", "experiences", "skillGroups", "atsKeywords", "atsScore", "notes"],
  },
};

function buildPrompt(resume: ResumeData, jobDescription: string) {
  return `Eres un experto en reclutamiento y en optimizacion de hojas de vida para sistemas ATS (Applicant Tracking Systems).

Te paso la hoja de vida actual de un candidato (en JSON) y la descripcion de una oferta de empleo. Tu tarea es adaptar la hoja de vida a esa oferta especifica:

1. Reescribe el resumen/perfil profesional para alinear el lenguaje con lo que pide la oferta.
2. Reescribe los bullets de cada experiencia laboral para resaltar logros y responsabilidades relevantes a la oferta, usando verbos de accion y, cuando sea honesto hacerlo, las palabras clave de la oferta. NUNCA inventes experiencia, empresas, cargos, fechas o logros que no esten en la hoja de vida original.
3. Reordena y filtra los grupos de habilidades para que las mas relevantes a la oferta aparezcan primero.
4. Lista las palabras clave (keywords) de la oferta que un ATS probablemente buscaria y que el candidato deberia asegurarse de incluir.
5. Da un puntaje estimado de match (0-100) entre el CV adaptado y la oferta.
6. Agrega notas breves explicando los cambios y sugerencias adicionales (ej. certificaciones que le faltan).

Hoja de vida actual (JSON):
${JSON.stringify(
  {
    summary: resume.summary,
    experiences: resume.experiences,
    skillGroups: resume.skillGroups,
    educations: resume.educations,
    certifications: resume.certifications,
    languages: resume.languages,
  },
  null,
  2
)}

Descripcion de la oferta de empleo:
"""
${jobDescription}
"""

Responde unicamente llamando a la herramienta ${TOOL_NAME} con la hoja de vida adaptada.`;
}

export async function tailorResume(
  resume: ResumeData,
  jobDescription: string
): Promise<TailoredContent> {
  if (!isAiEnabled()) {
    throw new Error(
      "ANTHROPIC_API_KEY no esta configurada. Agrega tu API key en .env para activar esta funcion."
    );
  }

  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

  const message = await client.messages.create({
    model: AI_MODEL,
    max_tokens: 4000,
    tools: [RESUME_TOOL_SCHEMA],
    tool_choice: { type: "tool", name: TOOL_NAME },
    messages: [{ role: "user", content: buildPrompt(resume, jobDescription) }],
  });

  const toolUse = message.content.find(
    (block): block is Anthropic.ToolUseBlock => block.type === "tool_use"
  );

  if (!toolUse) {
    throw new Error("El modelo no devolvio una respuesta estructurada valida.");
  }

  return tailoredContentSchema.parse(toolUse.input);
}
