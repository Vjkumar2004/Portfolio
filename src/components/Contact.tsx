"use client";
import { Section, SectionHeader } from "@/components/Section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <Section id="contact" className="py-16 sm:py-20">
      <SectionHeader title="📩 Get in Touch" subtitle="Feel free to reach out via email, phone, or connect with me on GitHub and LinkedIn." />
      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="space-y-3 text-sm">
            <p className="flex items-center gap-2"><Mail className="h-4 w-4" /> <a href="mailto:vijay909232@gmail.com" className="underline">vijay909232@gmail.com</a></p>
            <p className="flex items-center gap-2"><Phone className="h-4 w-4" /> <a href="tel:+919092322803" className="underline">+91 9092322803</a></p>
            <p className="flex items-center gap-2"><Github className="h-4 w-4" /> <a target="_blank" rel="noreferrer" href="https://github.com/Vjkumar2004" className="underline">github.com/Vjkumar2004</a></p>
            <p className="flex items-center gap-2"><Linkedin className="h-4 w-4" /> <a target="_blank" rel="noreferrer" href="https://linkedin.com/in/vijayakumar2004" className="underline">linkedin.com/in/vijayakumar2004</a></p>
          </div>
        </motion.div>

        <motion.form initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="Your name" />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.com" />
            </div>
          </div>
          <div>
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" placeholder="How can I help you?" rows={5} />
          </div>
          <Button type="submit" className="transition-transform hover:scale-[1.01]">Send Message</Button>
        </motion.form>
      </div>
    </Section>
  );
}


