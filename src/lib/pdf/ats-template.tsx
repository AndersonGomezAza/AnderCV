import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import type { ResumeData } from "@/lib/resume-shape";

const styles = StyleSheet.create({
  page: {
    fontFamily: "Helvetica",
    fontSize: 10.5,
    color: "#000000",
    padding: "36 40",
  },
  name: {
    fontFamily: "Helvetica-Bold",
    fontSize: 16,
    marginBottom: 2,
  },
  headline: {
    fontSize: 10.5,
    marginBottom: 6,
  },
  contactLine: {
    fontSize: 9.5,
    marginBottom: 14,
  },
  sectionTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 11,
    textTransform: "uppercase",
    marginTop: 14,
    marginBottom: 6,
    borderBottom: "1 solid #000000",
    paddingBottom: 2,
  },
  paragraph: {
    fontSize: 10,
    lineHeight: 1.45,
    marginBottom: 4,
  },
  entryTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 10.5,
  },
  skillCategory: {
    fontFamily: "Helvetica-Bold",
    fontSize: 10,
    marginTop: 6,
    marginBottom: 2,
  },
  entryMeta: {
    fontSize: 9.5,
    marginBottom: 3,
  },
  bulletLine: {
    fontSize: 10,
    lineHeight: 1.45,
    marginBottom: 2,
  },
  entry: {
    marginBottom: 9,
  },
});

function formatRange(start: string, end: string, current: boolean) {
  const endLabel = current ? "Actualidad" : end;
  return [start, endLabel].filter(Boolean).join(" - ");
}

export function AtsResumeTemplate({ data }: { data: ResumeData }) {
  const contact = [
    data.email,
    data.phone,
    data.location,
    data.linkedin,
    data.github,
    data.website,
  ].filter(Boolean);

  return (
    <Document title={`CV ATS - ${data.fullName}`} author={data.fullName}>
      <Page size="A4" style={styles.page}>
        <Text style={styles.name}>{data.fullName}</Text>
        {data.headline ? <Text style={styles.headline}>{data.headline}</Text> : null}
        {contact.length > 0 && (
          <Text style={styles.contactLine}>{contact.join(" | ")}</Text>
        )}

        {data.summary ? (
          <>
            <Text style={styles.sectionTitle}>Perfil Profesional</Text>
            <Text style={styles.paragraph}>{data.summary}</Text>
          </>
        ) : null}

        {data.experiences.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Experiencia Profesional</Text>
            {data.experiences.map((exp, i) => (
              <View key={i} style={styles.entry} wrap={false}>
                <Text style={styles.entryTitle}>
                  {exp.role} - {exp.company}
                </Text>
                <Text style={styles.entryMeta}>
                  {[exp.location, formatRange(exp.startDate, exp.endDate, exp.current)]
                    .filter(Boolean)
                    .join(" | ")}
                </Text>
                {exp.bullets.map((b, j) => (
                  <Text key={j} style={styles.bulletLine}>
                    - {b}
                  </Text>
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
                <Text style={styles.entryTitle}>{edu.degree}</Text>
                <Text style={styles.entryMeta}>
                  {[edu.institution, edu.location, formatRange(edu.startYear, edu.endYear, edu.inProgress)]
                    .filter(Boolean)
                    .join(" | ")}
                </Text>
              </View>
            ))}
          </>
        )}

        {data.skillGroups.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Habilidades Tecnicas</Text>
            {data.skillGroups.map((g, i) => (
              <View key={i} wrap={false}>
                <Text style={styles.skillCategory}>{g.category}</Text>
                {g.items.map((item, j) => (
                  <Text key={j} style={styles.bulletLine}>
                    - {item}
                  </Text>
                ))}
              </View>
            ))}
          </>
        )}

        {data.certifications.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Certificaciones</Text>
            {data.certifications.map((c, i) => (
              <Text key={i} style={styles.bulletLine}>
                - {c.name}
                {c.issuer ? ` - ${c.issuer}` : ""}
                {c.year ? ` (${c.year})` : ""}
              </Text>
            ))}
          </>
        )}

        {data.languages.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Idiomas</Text>
            {data.languages.map((l, i) => (
              <Text key={i} style={styles.bulletLine}>
                - {l.name} ({l.level})
              </Text>
            ))}
          </>
        )}
      </Page>
    </Document>
  );
}
