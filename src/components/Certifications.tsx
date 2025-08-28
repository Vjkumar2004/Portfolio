import { Section, SectionHeader } from "@/components/Section";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

type Certification = {
  title: string;
  issuer: string;
  date?: string;
  skills?: string[];
  verifyUrl?: string;
};

const certs: Certification[] = [
  {
    title: "Cloud Infrastructure & Deployment",
    issuer: "AWS Academy",
    date: "2024",
    skills: ["EC2","S3","IAM","VPC","Deployment"],
    verifyUrl: "https://www.credly.com/badges/d0827d52-034b-4946-9c96-68663db6f9b9/print",
  },
  {
    title: "Software Engineer Intern Certificate",
    issuer: "HackerRank",
    date: "2023",
    skills: ["Problem Solving","Algorithms","Data Structures"],
    verifyUrl: "https://www.hackerrank.com/certificates/137a01a82df3",
  },
];

export default function Certifications() {
  return (
    <Section id="certifications" className="py-16 sm:py-20">
      <SectionHeader title="Certifications" subtitle="Verified credentials and core competencies" />
      <div className="grid sm:grid-cols-2 gap-6">
        {certs.map((c) => (
          <Card key={c.title} className="p-6 border border-border/60 h-full">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold leading-tight">{c.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{c.issuer} {c.date ? `• ${c.date}` : ""}</p>
              </div>
              {c.verifyUrl ? (
                <a href={c.verifyUrl} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground">
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : null}
            </div>
            {c.skills && c.skills.length ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {c.skills.map((s) => (
                  <Badge key={s} variant="outline">{s}</Badge>
                ))}
              </div>
            ) : null}
          </Card>
        ))}
      </div>
    </Section>
  );
}


