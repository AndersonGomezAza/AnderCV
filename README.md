# AnderCV

Plataforma personal para mantener tu hoja de vida siempre actualizada, descargarla en
formato "bonito" o en formato ATS (PDF y Word), y adaptarla con IA a ofertas de empleo
especificas.

## Que incluye

- **Editor de CV**: perfil, experiencia, educacion, habilidades, certificaciones e
  idiomas. Todo se guarda en una base de datos Postgres al instante.
- **Descargas**:
  - PDF "bonito" (diseño con sidebar, pensado para verse bien).
  - PDF ATS (una sola columna, texto plano, pensado para que los sistemas de
    reclutamiento lo lean sin problemas).
  - Word (.docx) en formato ATS.
- **Adaptar a oferta con IA**: pegas la descripcion de una vacante y Claude reescribe tu
  resumen, tus logros y reordena tus habilidades para esa oferta especifica, agrega
  palabras clave ATS y te da un puntaje de match. Cada version queda guardada y se puede
  descargar por separado (no sobrescribe tu CV maestro).
- Protegida con una clave simple (pensada para un solo usuario: tu).

## Stack

- Next.js 16 (App Router, Server Actions) + TypeScript + Tailwind CSS v4
- shadcn/ui (Radix UI)
- Prisma 7 + Postgres (via `@prisma/adapter-pg`)
- `@react-pdf/renderer` para los PDF, `docx` para el Word
- `@anthropic-ai/sdk` (Claude) para la adaptacion con IA

## Configuracion local

1. Copia `.env.example` a `.env` y completa:
   - `DATABASE_URL`: corre `npx create-db` para obtener una base de datos Postgres
     gratis al instante (no pide cuenta). Guarda el `CLAIM_URL` que te imprime para
     reclamarla despues y que no se borre.
   - `APP_PASSWORD`: la clave con la que vas a entrar a la app.
   - `AUTH_SECRET`: genera uno con
     `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.
   - `ANTHROPIC_API_KEY` (opcional): solo si quieres activar "Adaptar a oferta con IA".
     Se crea en [console.anthropic.com](https://console.anthropic.com) y tiene
     facturacion separada de tu plan Claude Team/Pro (es pago por uso, muy barato con
     el modelo por defecto Haiku).

2. Instala dependencias y aplica el esquema de base de datos:

   ```bash
   npm install
   npx prisma migrate deploy
   npx prisma db seed   # opcional: precarga tu CV desde prisma/seed.ts
   ```

3. Corre el servidor de desarrollo:

   ```bash
   npm run dev
   ```

   Abre [http://localhost:3000](http://localhost:3000).

## Desplegar en Vercel

1. **Base de datos permanente**: la base de datos que crea `npx create-db` es temporal
   (se borra si no la reclamas). Antes de desplegar:
   - Abre el `CLAIM_URL` que te dio el comando y reclama la base de datos (gratis), o
   - Crea una nueva desde el dashboard de Vercel: *Storage → Create Database → Postgres*.
2. Sube el repo a GitHub y conectalo en [vercel.com/new](https://vercel.com/new).
3. En *Environment Variables* agrega `DATABASE_URL`, `APP_PASSWORD`, `AUTH_SECRET` y,
   si quieres la IA activada, `ANTHROPIC_API_KEY`.
4. Antes del primer deploy (o como *Build Command*), corre las migraciones contra la
   base de datos de produccion:

   ```bash
   npx prisma migrate deploy
   ```

5. Deploy. La app queda protegida por `APP_PASSWORD` desde el primer request.

## Estructura relevante

```
prisma/schema.prisma        Modelo de datos (Profile, Experience, JobApplication, ...)
prisma/seed.ts               Seed con el CV real de Anderson
src/lib/resume-shape.ts      Forma comun de "un CV" (para maestro y versiones IA)
src/lib/pdf/                 Plantillas de PDF (bonita y ATS)
src/app/api/export/          Rutas que generan PDF/DOCX para descargar
src/app/api/ai/tailor/       Ruta que llama a Claude para adaptar el CV
src/app/(app)/editor/        Editor del CV maestro
src/app/(app)/ofertas/       Pegar ofertas y generar versiones adaptadas
src/app/(app)/versiones/     Todas las descargas en un solo lugar
src/proxy.ts                 Proteccion por clave (reemplaza a "middleware" en Next 16)
```

## Comandos utiles

```bash
npm run dev              # servidor de desarrollo
npm run build            # build de produccion
npx prisma studio         # explorar/editar la base de datos visualmente
npx prisma migrate dev    # crear una nueva migracion tras cambiar el schema
```
