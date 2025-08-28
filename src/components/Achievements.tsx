import { Section, SectionHeader } from "@/components/Section";
import { Card } from "@/components/ui/card";
import { Award, Trophy, Medal } from "lucide-react";

type Achievement = {
  title: string;
  org?: string;
  date?: string;
  details?: string;
};

const achievements: Achievement[] = [
  {
    title: "Finalist — Anna University Chess Competition",
    org: "Anna University",
    date: "2023",
    details: "Advanced to finals representing college; top bracket performance in rapid format.",
  },
  {
    title: "200+ Problems Solved on LeetCode",
    org: "LeetCode",
    date: "2022–2025",
    details: "Data Structures & Algorithms: arrays, graphs, DP, trees with consistent streaks.",
  },
  {
    title: "Participant — Smart India Hackathon",
    org: "SIH",
    date: "2023",
    details: "Prototyped a scalable web solution with React and cloud backend in a 36-hour sprint.",
  },
];

export default function Achievements() {
  const icons = [Trophy, Award, Medal];
  return (
    <Section id="achievements" className="py-16 sm:py-20">
      <SectionHeader title="Achievements" subtitle="Highlights from competitions and continuous learning" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((a, idx) => {
          const Icon = icons[idx % icons.length]!;
          return (
            <Card key={a.title} className="p-6 border border-border/60 h-full">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-primary/10 text-primary p-2"><Icon className="h-5 w-5" /></div>
                <div className="space-y-1">
                  <h3 className="font-semibold leading-tight">{a.title}</h3>
                  {(a.org || a.date) ? (
                    <p className="text-xs text-muted-foreground">{[a.org, a.date].filter(Boolean).join(" • ")}</p>
                  ) : null}
                </div>
              </div>
              {a.details ? (
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{a.details}</p>
              ) : null}
            </Card>
          );
        })}
      </div>
    </Section>
  );
}


