import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const PROFILE_ID = "main";

async function main() {
  await prisma.profile.upsert({
    where: { id: PROFILE_ID },
    update: {
      fullName: "Anderson Rene Gomez Aza",
      headline: "Ingeniero de Software FullStack",
      email: "Andersonrenegomezaza@gmail.com",
      phone: "+57 313 562 5834",
      location: "Bogotá D.C., Colombia",
      linkedin: "linkedin.com/in/anderson-gomez-7693b7163",
      summary:
        "Ingeniero de Sistemas y Tecnólogo en Desarrollo de Software con sólida experiencia en desarrollo FullStack, administración de infraestructura tecnológica y optimización de procesos corporativos. Especialista en la creación de soluciones de software modulares y escalables utilizando Java (Spring Boot), TypeScript, JavaScript y arquitecturas basadas en microservicios y APIs REST. Experiencia avanzada en la gestión e integración de bases de datos relacionales y no relacionales (Oracle, PostgreSQL, MySQL). Profesional certificado como Microsoft Power BI Data Analyst Associate, con competencias clave para transformar datos complejos en tableros interactivos e insights estratégicos para el negocio. Posee un dominio del idioma inglés a nivel B2 y experiencia trabajando bajo metodologías ágiles (SCRUM).",
    },
    create: {
      id: PROFILE_ID,
      fullName: "Anderson Rene Gomez Aza",
      headline: "Ingeniero de Software FullStack",
      email: "Andersonrenegomezaza@gmail.com",
      phone: "+57 313 562 5834",
      location: "Bogotá D.C., Colombia",
      linkedin: "linkedin.com/in/anderson-gomez-7693b7163",
      summary:
        "Ingeniero de Sistemas y Tecnólogo en Desarrollo de Software con sólida experiencia en desarrollo FullStack, administración de infraestructura tecnológica y optimización de procesos corporativos. Especialista en la creación de soluciones de software modulares y escalables utilizando Java (Spring Boot), TypeScript, JavaScript y arquitecturas basadas en microservicios y APIs REST. Experiencia avanzada en la gestión e integración de bases de datos relacionales y no relacionales (Oracle, PostgreSQL, MySQL). Profesional certificado como Microsoft Power BI Data Analyst Associate, con competencias clave para transformar datos complejos en tableros interactivos e insights estratégicos para el negocio. Posee un dominio del idioma inglés a nivel B2 y experiencia trabajando bajo metodologías ágiles (SCRUM).",
    },
  });

  // Reiniciar listas para que el seed se pueda correr varias veces sin duplicar
  await prisma.experience.deleteMany({ where: { profileId: PROFILE_ID } });
  await prisma.education.deleteMany({ where: { profileId: PROFILE_ID } });
  await prisma.certification.deleteMany({ where: { profileId: PROFILE_ID } });
  await prisma.skillGroup.deleteMany({ where: { profileId: PROFILE_ID } });
  await prisma.language.deleteMany({ where: { profileId: PROFILE_ID } });

  await prisma.experience.createMany({
    data: [
      {
        profileId: PROFILE_ID,
        order: 0,
        company: "WOM Colombia",
        role: "Analista de Software FullStack",
        location: "Bogotá D.C., Colombia",
        startDate: "Julio 2025",
        endDate: "",
        current: true,
        bullets: [
          "Desarrollar e implementar software modular aplicando consistentemente buenas prácticas de programación y patrones de diseño.",
          "Diseñar y construir servicios robustos tanto para el BackEnd como para el FrontEnd de aplicaciones empresariales.",
          "Optimizar la conexión de servicios BackEnd y arquitecturas de software con bases de datos Oracle.",
          "Construir e iterar aplicaciones utilizando un ecosistema tecnológico moderno: JavaScript, TypeScript, JSP, Java, Maven, Spring Boot, AngularJS y ReactJS.",
          "Diseñar y consumir APIs REST mediante Servlets y peticiones seguras HTTPS.",
          "Colaborar de manera activa en equipos multidisciplinarios bajo la metodología ágil SCRUM.",
          "Gestionar el control de versiones y despliegues de código a través de GitLab.",
        ],
      },
      {
        profileId: PROFILE_ID,
        order: 1,
        company: "Constructora Nacional de Obras Civiles",
        role: "Coordinador de Sistemas y Telecomunicaciones",
        location: "Bogotá D.C., Colombia",
        startDate: "Febrero 2025",
        endDate: "Julio 2025",
        current: false,
        bullets: [
          "Liderar y coordinar el área de TI, garantizando la operatividad de la infraestructura tecnológica, telecomunicaciones y soporte técnico para más de 40 usuarios.",
          "Administrar y configurar servidores corporativos bajo entornos Windows Server, Endian y HikConnect.",
          "Diseñar, desplegar y realizar el mantenimiento de redes LAN locales y sistemas cerrados de televisión (CCTV).",
          "Supervisar el soporte técnico preventivo y correctivo de hardware, software y estaciones de impresión (Kyocera, Epson, Samsung).",
          "Participar activamente en la toma de decisiones estratégicas para la adquisición, actualización y modernización de la tecnología empresarial.",
          "Actuar como puente de comunicación directa con las direcciones de operaciones, contabilidad y seguridad para alinear las soluciones de TI con los objetivos estratégicos del negocio.",
        ],
      },
      {
        profileId: PROFILE_ID,
        order: 2,
        company: "WOT Jeans",
        role: "Auxiliar en Sistemas",
        location: "Bogotá D.C., Colombia",
        startDate: "Agosto 2022",
        endDate: "Diciembre 2024",
        current: false,
        bullets: [
          "Analizar y gestionar estadísticas de rendimiento digital mediante plataformas de analítica como Google Data Studio, Analytics y AdWords.",
          "Proveer soporte técnico integral (hardware y software) orientado a usuarios internos y puntos de venta a nivel nacional.",
          "Administrar y asegurar la correcta gestión y almacenamiento de la documentación digital de la compañía.",
          "Desarrollar scripts y optimizaciones de interfaz utilizando lenguajes de programación frontend (HTML, CSS, JavaScript, TypeScript).",
          "Brindar apoyo técnico al equipo de marketing en el despliegue de campañas digitales y en la ejecución de estrategias para la mejora del posicionamiento SEO.",
          "Coordinar requerimientos entre el área comercial y el departamento de TI para optimizar los procesos internos de venta.",
        ],
      },
      {
        profileId: PROFILE_ID,
        order: 3,
        company: "Backbone Technology",
        role: "Performance en Desarrollo (Prácticas Profesionales)",
        location: "Bogotá D.C., Colombia",
        startDate: "Agosto 2017",
        endDate: "Febrero 2018",
        current: false,
        bullets: [
          "Construir, maquetar y dar mantenimiento a portales web interactivos utilizando JavaScript, HTML y CSS.",
          "Gestionar, cargar y estructurar contenido digital a través del CMS ExpressionEngine.",
          "Monitorear y reportar métricas de rendimiento y posicionamiento web mediante herramientas SEO/SEM como Google Data Studio, Analytics y AdWords.",
          "Trabajar de forma coordinada con los equipos de contenido y comercial para mantener la coherencia comunicacional en las plataformas digitales.",
          "Desempeñar funciones bajo metodologías de desarrollo ágiles, presentando reportes periódicos de avance a los líderes técnicos.",
        ],
      },
    ],
  });

  await prisma.education.createMany({
    data: [
      {
        profileId: PROFILE_ID,
        order: 0,
        degree: "Ingeniería de Sistemas",
        institution: "Escuela Tecnológica Instituto Técnico Central",
        location: "Bogotá D.C.",
        startYear: "2024",
        endYear: "",
        inProgress: true,
      },
      {
        profileId: PROFILE_ID,
        order: 1,
        degree: "Tecnólogo en Desarrollo de Software",
        institution: "Escuela Tecnológica Instituto Técnico Central",
        location: "",
        startYear: "",
        endYear: "2024",
        inProgress: false,
      },
      {
        profileId: PROFILE_ID,
        order: 2,
        degree: "Full Stack Developer con JavaScript",
        institution: "Platzi",
        location: "",
        startYear: "",
        endYear: "2023",
        inProgress: false,
      },
      {
        profileId: PROFILE_ID,
        order: 3,
        degree: "Técnico Profesional en Computación",
        institution: "Escuela Tecnológica Instituto Técnico Central",
        location: "",
        startYear: "",
        endYear: "2022",
        inProgress: false,
      },
      {
        profileId: PROFILE_ID,
        order: 4,
        degree: "Técnico en Sistemas (Etapa Lectiva)",
        institution: "SENA",
        location: "Bogotá D.C.",
        startYear: "",
        endYear: "2019",
        inProgress: false,
      },
      {
        profileId: PROFILE_ID,
        order: 5,
        degree: "Técnico Programador de Software",
        institution: "SENA",
        location: "Bogotá D.C.",
        startYear: "",
        endYear: "2018",
        inProgress: false,
      },
    ],
  });

  await prisma.certification.createMany({
    data: [
      { profileId: PROFILE_ID, order: 0, name: "Microsoft Certified: Power BI Data Analyst Associate", issuer: "Microsoft", year: "2026" },
      { profileId: PROFILE_ID, order: 1, name: "Curso de Backend con Node.js: Base de Datos con PostgreSQL", issuer: "Platzi", year: "2023" },
      { profileId: PROFILE_ID, order: 2, name: "Curso de Backend con Node.js: Autenticación con Passport.js y JWT", issuer: "Platzi", year: "2023" },
      { profileId: PROFILE_ID, order: 3, name: "Curso de Backend con Node.js: API REST con Express.js", issuer: "Platzi", year: "2023" },
      { profileId: PROFILE_ID, order: 4, name: "Curso de Fundamentos de Angular", issuer: "Platzi", year: "2023" },
      { profileId: PROFILE_ID, order: 5, name: "Curso Profesional de Next.js", issuer: "Platzi", year: "2023" },
      { profileId: PROFILE_ID, order: 6, name: "Curso de React 17 con Webpack 5 y Sass", issuer: "Platzi", year: "2023" },
      { profileId: PROFILE_ID, order: 7, name: "Curso de Frontend Developer", issuer: "Platzi", year: "2022" },
      { profileId: PROFILE_ID, order: 8, name: "Curso Profesional de Git y GitHub", issuer: "Platzi", year: "2022" },
      { profileId: PROFILE_ID, order: 9, name: "Curso de Introducción al Pensamiento Computacional con Python", issuer: "Platzi", year: "2022" },
      { profileId: PROFILE_ID, order: 10, name: "Maquetación profesional para dispositivos digitales", issuer: "SENA", year: "2017" },
      { profileId: PROFILE_ID, order: 11, name: "Arquitectura de computadores", issuer: "SENA", year: "2017" },
    ],
  });

  await prisma.skillGroup.createMany({
    data: [
      { profileId: PROFILE_ID, order: 0, category: "Lenguajes de Programación", items: ["Java", "TypeScript", "JavaScript", "Python", "PHP", "HTML", "CSS"] },
      { profileId: PROFILE_ID, order: 1, category: "Frameworks y Librerías", items: ["Spring Boot", "ReactJS", "Next.js", "AngularJS", "Node.js", "Vue.js", "Express.js", "Bootstrap"] },
      { profileId: PROFILE_ID, order: 2, category: "Análisis de Datos y BI", items: ["Microsoft Power BI", "Google Data Studio", "Google Analytics", "Google AdWords"] },
      { profileId: PROFILE_ID, order: 3, category: "Bases de Datos", items: ["Oracle", "PostgreSQL", "MySQL", "SQL Server", "MongoDB", "MySQL Workbench"] },
      { profileId: PROFILE_ID, order: 4, category: "Herramientas y DevOps", items: ["Git", "GitLab", "GitHub", "Docker", "AWS", "Firebase", "Maven", "Webpack"] },
      { profileId: PROFILE_ID, order: 5, category: "Sistemas y Redes", items: ["Windows Server", "Linux", "WebLogic", "Endian", "HikConnect", "Gestión de Dominios", "Redes LAN y CCTV"] },
    ],
  });

  await prisma.language.createMany({
    data: [
      { profileId: PROFILE_ID, order: 0, name: "Español", level: "Nativo" },
      { profileId: PROFILE_ID, order: 1, name: "Inglés", level: "Intermedio Alto (B2)" },
    ],
  });

  console.log("Seed completado para el perfil:", PROFILE_ID);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
