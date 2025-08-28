"use client";
import { Section, SectionHeader } from "@/components/Section";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Dynamic Form Builder",
    desc: "Customizable form builder for dynamic form creation and management.",
    stack: ["React", "TypeScript"],
    github: "https://github.com/Vjkumar2004/dynamic_formBuilder",
  },
  {
    title: "Moi Web – Ceremonial Gift Automation Platform",
    desc: "React.js + Twilio API to automate SMS for wedding contributors.",
    stack: ["React", "Twilio API"],
    github: "https://github.com/Vjkumar2004/Moi-Web",
  },
  {
    title: "Document Format Converter",
    desc: "Convert DOC, PDF, PNG, JPG using Python Flask + React.js.",
    stack: ["Flask", "React"],
    github: "https://github.com/Vjkumar2004/Document-Format-Converter",
  },
  {
    title: "Link Store Extension",
    desc: "Chrome extension for saving, organizing, and retrieving links efficiently.",
    stack: ["Chrome", "JavaScript"],
    github: "https://microsoftedge.microsoft.com/addons/detail/link-store/dlejgkaofenehmplphncmckhhndccdkk",
  },
];

export default function Projects() {
  return (
    <Section id="projects" className="py-16 sm:py-20">
      <SectionHeader title="Projects" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, idx) => (
          <motion.div key={p.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.05 }}>
            <Card className="p-6 h-full hover:shadow-xl transition-all rounded-2xl border border-border/60">
              <h3 className="font-semibold text-lg tracking-tight">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span key={s} className="rounded-full bg-secondary text-secondary-foreground text-xs px-2 py-0.5">
                    {s}
                  </span>
                ))}
              </div>
              {p.github ? (
                <Button asChild size="sm" variant="outline" className="mt-4 hover:scale-[1.01]">
                  <a href={p.github} target="_blank" rel="noreferrer">
                    <Github className="h-4 w-4 mr-2" /> GitHub
                  </a>
                </Button>
              ) : null}
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}


