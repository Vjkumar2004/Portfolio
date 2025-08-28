"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const RESUME_PREVIEW_URL =
  "https://drive.google.com/file/d/1Hd8kPG3Q3P1UX9xJlRuC_qYEiwngy3ol/view?usp=drive_link";

const RESUME_DOWNLOAD_URL =
  "https://drive.google.com/uc?export=download&id=1Hd8kPG3Q3P1UX9xJlRuC_qYEiwngy3ol";

export default function Hero() {
  return (
    <div className="relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background to-background pointer-events-none" />
      <div className="absolute -top-24 right-0 h-80 w-80 rounded-full blur-3xl bg-fuchsia-500/20 pointer-events-none" />
      <div className="absolute -bottom-24 left-0 h-80 w-80 rounded-full blur-3xl bg-cyan-500/20 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-28 md:py-32">
        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-cyan-500"
        >
          Vijayakumar M
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-3 text-xl sm:text-2xl text-muted-foreground"
        >
          Aspiring Software Developer | Java & Web Development Enthusiast
        </motion.p>

        {/* Short bio */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-2xl text-base sm:text-lg text-muted-foreground"
        >
          I am a passionate Computer Science and Engineering student skilled in
          Java, Python, and React.js. I love solving problems, building scalable
          applications, and exploring innovative web technologies.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          {/* View Resume (programmatic open to avoid any anchor/asChild quirks) */}
          <Button
            size="lg"
            className="shadow-md"
            onClick={() => window.open(RESUME_PREVIEW_URL, "_blank", "noopener,noreferrer")}
            aria-label="View Resume in new tab"
          >
            View Resume
          </Button>

          {/* Download Resume (native anchor download) */}
          <Button asChild size="lg" variant="outline" className="shadow-md">
            <a
              href={RESUME_DOWNLOAD_URL}
              download
              className="transition-transform hover:scale-[1.03]"
              aria-label="Download Resume PDF"
            >
              Download Resume
            </a>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
