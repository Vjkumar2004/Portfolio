import { Section, SectionHeader } from "@/components/Section";
import { Separator } from "@/components/ui/separator";

const items = [
  {
    role: "Bluestock Fintech",
    date: "Feb–Mar 2025",
    desc: "Built IPO Management System with React.js + Firebase + Python",
    bullets: [
      "Implemented React-based dashboards with role-based access",
      "Integrated Firebase Auth & Firestore for data workflows",
      "Automated data processing with Python Cloud Functions",
    ],
  },
  {
    role: "Phoenix Softech",
    date: "Jun–Jul 2022",
    desc: "Worked on Spring Boot & AWS backend development",
    bullets: [
      "Developed REST APIs with Spring Boot and JPA",
      "Deployed services to AWS (EC2, RDS) with CI/CD",
      "Improved API response times via query optimization",
    ],
  },
];

export default function Experience() {
  return (
    <Section id="experience" className="py-16 sm:py-20">
      <SectionHeader title="Experience" />
      <div className="relative pl-6">
        <div className="absolute left-0 top-0 bottom-0 w-px bg-border" />
        <div className="space-y-8">
          {items.map((i, idx) => (
            <div key={idx} className="relative">
              <div className="absolute -left-1.5 top-1.5 h-3 w-3 rounded-full bg-primary" />
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <h3 className="font-semibold">{i.role}</h3>
                <span className="text-sm text-muted-foreground">{i.date}</span>
              </div>
              <p className="mt-2 text-muted-foreground">{i.desc}</p>
              {i.bullets ? (
                <ul className="mt-3 list-disc pl-6 marker:text-muted-foreground/80 text-sm text-muted-foreground space-y-1">
                  {i.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              ) : null}
              {idx < items.length - 1 ? <Separator className="mt-6" /> : null}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}


