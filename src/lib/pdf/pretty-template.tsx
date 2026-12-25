import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import type { ResumeData } from "@/lib/resume-shape";

const ACCENT = "#1d4ed8";
const ACCENT_DARK = "#1e293b";

const styles = StyleSheet.create({
  page: {
    flexDirection: "row",
    fontFamily: "Helvetica",
    fontSize: 9.5,
    color: "#1f2937",
  },
  sidebar: {
    width: "32%",
    backgroundColor: ACCENT_DARK,
    color: "#ffffff",
    padding: 22,
  },
  main: {
    width: "68%",
    padding: "28 26",
  },
  name: {
    fontFamily: "Helvetica-Bold",
    fontSize: 18,
    color: "#ffffff",
    marginBottom: 2,
  },
  headline: {
    fontSize: 10,
    color: "#93c5fd",
    marginBottom: 14,
  },
  sidebarSectionTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 9,
    color: "#93c5fd",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginTop: 16,
    marginBottom: 6,
  },
  sidebarText: {
    fontSize: 8.5,
    color: "#e2e8f0",
    marginBottom: 4,
    lineHeight: 1.4,
  },
  chip: {
    fontSize: 8,
    backgroundColor: "rgba(255,255,255,0.12)",
    color: "#f1f5f9",
    paddingVertical: 2.5,
    paddingHorizontal: 6,
    borderRadius: 3,
    marginRight: 4,
    marginBottom: 4,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  sectionTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 11,
    color: ACCENT,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 6,
    marginTop: 16,
    borderBottom: `1.5 solid ${ACCENT}`,
    paddingBottom: 3,
  },
  summary: {
    fontSize: 9.5,
    lineHeight: 1.5,
    color: "#374151",
  },
  entry: {
    marginBottom: 10,
  },
  entryHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  entryTitle: {
    flex: 1,
    flexShrink: 1,
    fontFamily: "Helvetica-Bold",
    fontSize: 10,
    color: "#111827",
    paddingRight: 8,
  },
  entryDate: {
    flexShrink: 0,
    fontSize: 8.5,
    color: "#6b7280",
    textAlign: "right",
  },
  entrySubtitle: {
    fontSize: 9,
    color: ACCENT,
    marginBottom: 3,
  },
  bullet: {
    flexDirection: "row",
    marginBottom: 2,
  },
  bulletMark: {
    width: 8,
    fontSize: 9,
    color: ACCENT,
  },
  bulletText: {
    flex: 1,
    fontSize: 9,
    lineHeight: 1.4,
    color: "#374151",
  },
});

function formatRange(start: string, end: string, current: boolean) {
  const endLabel = current ? "Actualidad" : end;
  return [start, endLabel].filter(Boolean).join(" — ");
}

export function PrettyResumeTemplate({ data }: { data: ResumeData }) {
  const contactLines = [data.email, data.phone, data.location].filter(Boolean);
  const links = [data.linkedin, data.github, data.website].filter(Boolean);

  return (
    <Document title={`CV - ${data.fullName}`} author={data.fullName}>
      <Page size="A4" style={styles.page}>
        <View style={styles.sidebar}>
          <Text style={styles.name}>{data.fullName}</Text>
          {data.headline ? <Text style={styles.headline}>{data.headline}</Text> : null}

          <Text style={styles.sidebarSectionTitle}>Contacto</Text>
          {contactLines.map((line) => (
            <Text key={line} style={styles.sidebarText}>
              {line}
            </Text>
          ))}
          {links.map((line) => (
            <Text key={line} style={styles.sidebarText}>
              {line}
            </Text>
          ))}

          {data.languages.length > 0 && (
            <>
              <Text style={styles.sidebarSectionTitle}>Idiomas</Text>
              {data.languages.map((l) => (
                <Text key={l.name} style={styles.sidebarText}>
                  {l.name}
                  {l.level ? ` — ${l.level}` : ""}
                </Text>
              ))}
            </>
          )}

          {data.skillGroups.length > 0 && (
            <>
              <Text style={styles.sidebarSectionTitle}>Habilidades</Text>
              {data.skillGroups.map((group) => (
                <View key={group.category} style={{ marginBottom: 8 }}>
                  <Text style={[styles.sidebarText, { fontFamily: "Helvetica-Bold" }]}>
                    {group.category}
                  </Text>
                  <View style={styles.chipRow}>
                    {group.items.map((item) => (
                      <Text key={item} style={styles.chip}>
                        {item}
                      </Text>
                    ))}
                  </View>
                </View>
              ))}
            </>
          )}

          {data.certifications.length > 0 && (
            <>
              <Text style={styles.sidebarSectionTitle}>Certificaciones</Text>
              {data.certifications.map((c) => (
                <Text key={c.name} style={styles.sidebarText}>
                  {c.name}
                  {c.year ? ` (${c.year})` : ""}
                </Text>
              ))}
            </>
          )}
        </View>

        <View style={styles.main}>
          {data.summary ? (
            <>
              <Text style={[styles.sectionTitle, { marginTop: 0 }]}>Perfil</Text>
              <Text style={styles.summary}>{data.summary}</Text>
            </>
          ) : null}

          {data.experiences.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Experiencia</Text>
              {data.experiences.map((exp, i) => (
                <View key={i} style={styles.entry} wrap={false}>
                  <View style={styles.entryHeaderRow}>
                    <Text style={styles.entryTitle}>{exp.role}</Text>
                    <Text style={styles.entryDate}>
                      {formatRange(exp.startDate, exp.endDate, exp.current)}
                    </Text>
                  </View>
                  <Text style={styles.entrySubtitle}>
                    {[exp.company, exp.location].filter(Boolean).join(" · ")}
                  </Text>
                  {exp.bullets.map((b, j) => (
                    <View key={j} style={styles.bullet}>
                      <Text style={styles.bulletMark}>•</Text>
                      <Text style={styles.bulletText}>{b}</Text>
                    </View>
                  ))}
                </View>
              ))}
            </>
          )}

          {data.educations.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Educacion</Text>
              {data.educations.map((edu, i) => (
                <View key={i} style={styles.entry} wrap={false}>
                  <View style={styles.entryHeaderRow}>
                    <Text style={styles.entryTitle}>{edu.degree}</Text>
                    <Text style={styles.entryDate}>
                      {formatRange(edu.startYear, edu.endYear, edu.inProgress)}
                    </Text>
                  </View>
                  <Text style={styles.entrySubtitle}>
                    {[edu.institution, edu.location].filter(Boolean).join(" · ")}
                  </Text>
                </View>
              ))}
            </>
          )}
        </View>
      </Page>
    </Document>
  );
}
