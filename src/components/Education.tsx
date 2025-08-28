import { Section, SectionHeader } from "@/components/Section";

type EduItem = {
  title: string;
  institution?: string;
  result?: string;
  period?: string; // e.g., 2021–2025 or 2019
  details?: string[];
};

const edu: EduItem[] = [
  {
    title: "B.E. Computer Science",
    institution: "AAA College of Engineering & Technology",
    result: "CGPA 8.1",
    period: "2021–2025",
    details: [
      "Coursework: Data Structures, Algorithms, DBMS, OS, Computer Networks",
      "Projects: IPO Management System, Document Format Converter",
      "Activities: Smart India Hackathon participant; coding contests",
    ],
  },
  {
    title: "Class XII (HSC)",
    institution: "Velankanni Matha Hr. Sec. School",
    result: "87.6%",
    period: "2020-2021",
    details: [
      "Stream: Science",
      "Focus on Mathematics, Physics, and Computer Science",
    ],
  },
  {
    title: "Class X (SSLC)",
    institution: "Velankanni Matha Hr. Sec. School",
    result: "80%",
    period: "2018-2019",
    details: [
      "School-level coding and chess club involvement",
    ],
  },
];

export default function Education() {
  return (
    <Section id="education" className="py-16 sm:py-20">
      <SectionHeader title="Education" />
      <div className="relative pl-6">
        <div className="absolute left-0 top-0 bottom-0 w-px bg-border" />
        <div className="space-y-6">
          {edu.map((e) => (
            <div key={`${e.title}-${e.period}`} className="relative">
              <div className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full bg-primary" />
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
                <div>
                  <h3 className="font-semibold leading-tight">{e.title}</h3>
                  {e.institution ? (
                    <p className="text-sm text-muted-foreground">{e.institution}</p>
                  ) : null}
                  {(e.result && !e.details) ? (
                    <p className="text-sm text-muted-foreground mt-1">{e.result}</p>
                  ) : null}
                </div>
                {e.period ? (
                  <span className="text-sm text-muted-foreground sm:text-right">{e.period}</span>
                ) : null}
              </div>
              {e.result && e.details ? (
                <p className="text-sm text-muted-foreground mt-1">{e.result}</p>
              ) : null}
              {e.details ? (
                <ul className="mt-2 list-disc pl-6 marker:text-muted-foreground/80 text-sm text-muted-foreground space-y-1">
                  {e.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}


