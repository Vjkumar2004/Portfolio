import { Section, SectionHeader } from "@/components/Section";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

function Bar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1"><span>{label}</span><span className="text-muted-foreground">{value}%</span></div>
      <div className="h-2 rounded-full bg-secondary">
        <div className="h-2 rounded-full bg-primary" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

export default function Skills() {
  const groups: { title: string; items: string[] }[] = [
    { title: "Languages & Frameworks", items: ["Java","Python","JavaScript","React.js","SQL","HTML","CSS"] },
    { title: "Tools & Tech", items: ["Spring","Git","Firebase","Twilio API","MySQL","AWS"] },
    { title: "Soft Skills", items: ["Problem Solving","Team Collaboration","Communication"] },
  ];
  return (
    <Section id="skills" className="py-16 sm:py-20">
      <SectionHeader title="Skills" />
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="p-6 space-y-4">
          <h3 className="font-semibold">Languages & Frameworks</h3>
          <div className="grid gap-3">
            <Bar label="Java" value={80} />
            <Bar label="Python" value={60} />
            <Bar label="JavaScript" value={62} />
            <Bar label="React.js" value={70} />
            <Bar label="SQL" value={75} />
            <Bar label="HTML/CSS" value={90} />
          </div>
        </Card>
        <Card className="p-6 space-y-4">
          <h3 className="font-semibold">Tools & Tech</h3>
          <div className="flex flex-wrap gap-2">
            {["Spring","Git","Firebase","Twilio API","MySQL","AWS"].map((s) => (
              <span key={s} className="rounded-full bg-secondary text-secondary-foreground text-xs px-3 py-1">{s}</span>
            ))}
          </div>
          <Separator />
          <div className="grid gap-3">
            <Bar label="AWS" value={50} />
            <Bar label="Spring" value={40} />
          </div>
        </Card>
        <Card className="p-6 space-y-4">
          <h3 className="font-semibold">Soft Skills</h3>
          <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
            <li>Problem Solving with attention to trade-offs</li>
            <li>Team Collaboration in agile setups</li>
            <li>Clear written and verbal Communication</li>
          </ul>
        </Card>
      </div>
    </Section>
  );
}


