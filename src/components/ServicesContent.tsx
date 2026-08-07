"use client";

import { motion } from "framer-motion";
import {
  Smartphone,
  Database,
  Cloud,
  Zap,
  Layout,
  ShoppingCart,
  Building2,
  Truck,
  CreditCard,
  Landmark,
  Briefcase,
} from "lucide-react";
import { Badge, Button, Card, Section, SectionHeading } from "@/components/ui";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7 },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const coreServices = [
  {
    icon: <Layout className="w-12 h-12" />,
    title: "Custom Web Development",
    description:
      "Responsive, high-performance websites built with Next.js, React, TypeScript, Tailwind CSS and modern Jamstack architecture.",
    features: ["SPA / SSR / SSG", "SEO optimized", "Progressive Web Apps", "Headless CMS integration"],
  },
  {
    icon: <Smartphone className="w-12 h-12" />,
    title: "Cross-Platform Mobile Apps",
    description:
      "Native-like iOS & Android applications developed once using React Native, Flutter or Expo — maximum code reuse, consistent experience.",
    features: ["iOS + Android from one codebase", "Push notifications", "Offline capabilities", "App Store & Play Store deployment"],
  },
  {
    icon: <Database className="w-12 h-12" />,
    title: "Backend & API Development",
    description:
      "Robust, scalable server-side solutions — REST & GraphQL APIs, microservices, authentication, real-time features.",
    features: ["Node.js / Express / NestJS", "GraphQL / Apollo", "PostgreSQL / MongoDB / Prisma", "WebSockets / Socket.io"],
  },
  {
    icon: <Cloud className="w-12 h-12" />,
    title: "Cloud Architecture & DevOps",
    description:
      "Modern cloud-native infrastructure — serverless, containers, CI/CD pipelines, monitoring, auto-scaling.",
    features: ["AWS / Vercel / Azure / GCP", "Docker & Kubernetes", "GitHub Actions / Jenkins", "Terraform & Infrastructure as Code"],
  },
];

const industrySolutions = [
  {
    icon: <ShoppingCart className="w-10 h-10" />,
    title: "E-Commerce Platforms",
    industries: "Retail • Fashion • Electronics • Marketplace",
    description:
      "Headless commerce, Shopify / Medusa / Saleor integrations, custom checkout flows, multi-vendor support, payment gateways.",
  },
  {
    icon: <CreditCard className="w-10 h-10" />,
    title: "FinTech & Banking Solutions",
    industries: "Digital Banking • Payment Gateways • Lending • Insurance",
    description:
      "Secure transaction systems, KYC/AML compliance, wallet apps, fraud detection, open banking APIs.",
  },
  {
    icon: <Truck className="w-10 h-10" />,
    title: "Logistics & Supply Chain",
    industries: "Transportation • Warehousing • Last-mile Delivery • Fleet Management",
    description:
      "Real-time tracking, route optimization, warehouse management systems, driver apps, IoT integration.",
  },
  {
    icon: <Building2 className="w-10 h-10" />,
    title: "Real Estate & Property Tech",
    industries: "Residential • Commercial • Property Management • Vacation Rentals",
    description:
      "Property listing portals, virtual tours, CRM, tenant portals, smart home integrations, booking engines.",
  },
  {
    icon: <Landmark className="w-10 h-10" />,
    title: "Enterprise & Government Systems",
    industries: "Public Sector • Healthcare • Education • NGOs",
    description:
      "Secure internal portals, document management, workflow automation, compliance-ready architecture.",
  },
  {
    icon: <Briefcase className="w-10 h-10" />,
    title: "SaaS Product Development",
    industries: "B2B Software • Productivity • HR Tech • EdTech",
    description:
      "Multi-tenant architecture, subscription billing, admin dashboards, analytics, white-label capabilities.",
  },
];

const deliveryPractices = [
  {
    title: "TypeScript + Modern Tooling",
    desc: "100% typed codebases with ESLint, Prettier, Husky, tsup, Vite / Turborepo",
  },
  {
    title: "Clean Architecture & DDD",
    desc: "Domain-driven design, use-case centric layers, dependency inversion, vertical slice architecture",
  },
  {
    title: "Event-Driven & CQRS",
    desc: "Event sourcing, message queues (RabbitMQ/Kafka), command/query separation when complexity requires it",
  },
  {
    title: "Continuous Delivery / GitOps",
    desc: "Trunk-based development, feature flags, automated preview environments, progressive delivery",
  },
  {
    title: "Observability First",
    desc: "OpenTelemetry, structured logging, distributed tracing, dashboards (Grafana/Prometheus)",
  },
  {
    title: "Security by Design",
    desc: "OWASP Top 10 mitigation, secret scanning, SAST/DAST, dependency scanning, zero-trust principles",
  },
];

export default function ServicesContent() {
  return (
    <main>
      {/* Hero — theme-reactive */}
      <Section tone="light" size="lg" animate={false} className="relative pt-32 md:pt-44 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 dark:opacity-100" />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <Badge variant="eyebrow" className="mb-6">
              World-Class Software Engineering
            </Badge>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold mb-8 leading-tight tracking-tight">
              Modern Software <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-brand-600 via-cyan-600 to-teal-600 dark:from-brand-400 dark:via-cyan-400 dark:to-teal-400 bg-clip-text text-transparent">
                Delivered at Its Best
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-content-muted max-w-4xl mx-auto leading-relaxed mb-12">
              We combine clean architecture, domain-driven design, event sourcing, micro-frontends, serverless patterns,
              TypeScript-first development and continuous delivery to create maintainable, scalable, and delightful digital products.
            </p>

            <div className="flex flex-wrap justify-center gap-6">
              <Button href="/contact" size="lg">
                Start Your Project
                <Zap className="w-5 h-5" />
              </Button>
              <Button href="#industries" variant="secondary" size="lg">
                See Industry Solutions
              </Button>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Core Services */}
      <Section tone="light" size="lg">
        <SectionHeading
          title="Core Development Capabilities"
          subtitle="Every project is built using battle-tested patterns and modern practices that deliver long-term value."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {coreServices.map((service, i) => (
            <motion.div key={i} variants={fadeInUp}>
              <Card className="p-8 h-full">
                <div className="mb-6 text-brand-500">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-content">{service.title}</h3>
                <p className="text-content-muted mb-6">{service.description}</p>
                <ul className="space-y-2 text-sm text-content-muted">
                  {service.features.map((f, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                      {f}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Industry Solutions */}
      <Section tone="muted" size="lg" id="industries">
        <SectionHeading
          title="Industry-Specific Solutions"
          subtitle="Tailored digital products that solve real problems in your vertical."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industrySolutions.map((solution, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
            >
              <Card className="p-8 h-full">
                <div className="text-brand-500 mb-6">{solution.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-content">{solution.title}</h3>
                <p className="text-content-muted text-sm mb-4 font-medium">{solution.industries}</p>
                <p className="text-content-muted">{solution.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Modern Delivery Practices — theme-reactive */}
      <Section tone="light" size="lg">
        <SectionHeading
          title="How We Deliver World-Class Software"
          subtitle="Modern development is no longer about writing code — it's about creating maintainable, evolvable systems that deliver continuous business value."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {deliveryPractices.map((item, i) => (
            <motion.div key={i} variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <Card hover={false} className="p-8 h-full hover:border-brand-500/50 transition-colors duration-300">
                <h3 className="text-2xl font-bold mb-4 text-brand-600 dark:text-brand-300">{item.title}</h3>
                <p className="text-content-muted">{item.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Final CTA — brand-gradient band, intentionally fixed in both themes (see globals.css token comments) */}
      <Section tone="dark" size="lg" className="bg-gradient-cta text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold mb-8"
        >
          Ready to Build Something Remarkable?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto opacity-90"
        >
          Let&apos;s create software that doesn&apos;t just work — it transforms your business.
        </motion.p>

        <div className="flex flex-wrap justify-center gap-6">
          <Button href="/contact" variant="inverse">
            Start a Project
          </Button>
          <Button href="/portfolio" variant="outline">
            View Our Work
          </Button>
        </div>
      </Section>
    </main>
  );
}
