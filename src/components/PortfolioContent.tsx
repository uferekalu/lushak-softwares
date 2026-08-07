"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink, ArrowRight, Code } from "lucide-react";
import { Badge, Button, Card, Section } from "@/components/ui";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7 },
  },
};

const projects = [
  {
    id: 1,
    title: "QuickSearchPlus",
    category: "Productivity / Collaboration Software (SaaS)",
    description:
      `QuickSearchPlus is an AI-powered productivity and knowledge management platform
      that automates meeting planning, live discussions, and follow-ups while
      capturing key insights in real time. It also modernizes bookmarking by
      making it easy to save, organize, and search information from across the
      web—bringing meeting notes and web resources together in one centralized, searchable workspace.`,
    image: "/images/quicksearch.png",
    tags: ["React Native", "Next.js", "NestJS", "MySQL", "WebSocket", "Stripe"],
    year: "2025",
    link: "https://quicksearchplus.com",
  },
  {
    id: 2,
    title: "Protocol Department",
    category: "Internal Operations Software",
    description:
      `A minister-tracking application built for the Presbyterian Church of Nigeria's
      Protocol Department, handling secure phone-number-based login and account
      registration for coordinating and tracking ministers across the organization.`,
    image: "/images/protocol-department.png",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    year: "2026",
    link: "https://frontend-omega-five-83.vercel.app/",
  },
  {
    id: 3,
    title: "Media Department",
    category: "Internal Operations Software",
    description:
      `A broadcast and production coordination application built for the Presbyterian
      Church of Nigeria's Media Department, giving the team a dedicated, secured portal
      to manage their department's workflows.`,
    image: "/images/media-department.png",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    year: "2026",
    link: "https://media-frontend-beta.vercel.app/",
  },
];

export default function PortfolioContent() {
  return (
    <main>
      {/* Hero — theme-reactive */}
      <Section tone="light" size="lg" animate={false} className="relative pt-32 md:pt-44 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(59,130,246,0.15),transparent_50%)]" />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <div className="inline-flex items-center gap-3 mb-8">
              <Badge variant="eyebrow">
                <Code className="w-4 h-4 inline mr-2 -mt-0.5" /> Selected Works
              </Badge>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold mb-8 leading-none tracking-tight">
              Real Impact,<br />
              <span className="bg-gradient-to-r from-cyan-600 via-brand-600 to-accent-600 dark:from-cyan-400 dark:via-brand-400 dark:to-accent-500 bg-clip-text text-transparent">
                Real Projects
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-content-muted max-w-4xl mx-auto leading-relaxed">
              A curated showcase of digital products we&apos;ve built that solve real problems, scale to thousands of users, and generate measurable business value.
            </p>
          </motion.div>
        </div>
      </Section>

      {/* Projects Grid */}
      <Section tone="light" size="lg">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10"
        >
          {projects.map((project) => (
            <motion.article key={project.id} variants={item}>
              <Card className="flex flex-col h-full">
                <div className="relative h-64 md:h-72 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />

                  <div className="absolute top-5 left-5 z-20">
                    <Badge variant="overlay">{project.category}</Badge>
                  </div>

                  <div className="absolute top-5 right-5 z-20">
                    <span className="px-4 py-2 bg-surface-elevated/90 text-content text-sm font-semibold rounded-full shadow-md">
                      {project.year}
                    </span>
                  </div>
                </div>

                <div className="p-7 md:p-9 flex flex-col flex-grow">
                  <h3 className="text-2xl md:text-3xl font-bold text-content mb-4">{project.title}</h3>

                  <p className="text-content-muted mb-6 flex-grow whitespace-pre-line">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="tag">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between mt-auto pt-6 border-t border-border">
                    {project.link !== "#" ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-brand-600 hover:text-brand-700 font-medium transition-colors"
                      >
                        View Project
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    ) : (
                      <span className="text-content-muted text-sm font-medium italic">
                        Case study coming soon
                      </span>
                    )}
                  </div>
                </div>
              </Card>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-center mt-20"
        >
          <Button href="/contact" size="lg">
            Have a project in mind?
            <ArrowRight className="w-5 h-5" />
          </Button>
        </motion.div>
      </Section>
    </main>
  );
}
