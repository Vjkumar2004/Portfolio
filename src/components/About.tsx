import { Section, SectionHeader } from "@/components/Section";
import Image from "next/image";
import profile from "@/Portfolio_img.jpeg";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sparkles } from "lucide-react";

export default function About() {
  return (
    <Section id="about" className="py-16 sm:py-20">
      <SectionHeader title="About" />
      <div className="grid md:grid-cols-[220px,1fr] gap-10 items-center">
        <div className="flex justify-center md:justify-center">
          <div className="h-44 w-44 rounded-full overflow-hidden shadow-2xl ring-2 ring-primary/20">
            <Image src={profile} alt="Vijayakumar M" width={176} height={176} className="h-full w-full object-cover" priority />
          </div>
        </div>
        <div className="space-y-6 md:max-w-2xl mx-auto text-center">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Badge variant="secondary" className="gap-1"><Sparkles className="h-3.5 w-3.5" /> Open to Opportunities</Badge>
            <Badge variant="outline">Java</Badge>
            <Badge variant="outline">React</Badge>
            <Badge variant="outline">AWS</Badge>
          </div>
          <div className="space-y-3 text-muted-foreground">
            <p>
              I am a Computer Science and Engineering student focused on building reliable, scalable software products. I’ve worked across the stack with Java, Spring, React, and cloud services, and I enjoy transforming ideas into performant, maintainable systems.
            </p>
            <p>
              Recently, I contributed to an IPO Management platform at Bluestock Fintech, integrating real-time workflows with React, Firebase, and Python services. I enjoy tackling complex problems, optimizing flows, and delivering UX with attention to detail.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-4 text-left">
            {["Software Developer Intern @ Bluestock Fintech","AWS Certified (Cloud Infrastructure & Deployment)","Solved 200+ LeetCode Problems"].map((t) => (
              <Card key={t} className="p-4 text-sm">
                {t}
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}


