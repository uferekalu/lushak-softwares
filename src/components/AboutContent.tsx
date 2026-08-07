"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Rocket, ShieldCheck, Users, Zap } from "lucide-react";
import { Button, Section, SectionHeading, Stat, Card } from "@/components/ui";

const values = [
    {
        icon: <Rocket className="w-10 h-10 text-brand-500" />,
        title: "Innovation First",
        desc: "We embrace cutting-edge technologies to build future-ready solutions.",
    },
    {
        icon: <ShieldCheck className="w-10 h-10 text-brand-500" />,
        title: "Security & Reliability",
        desc: "Every project is built with best security practices and rock-solid performance.",
    },
    {
        icon: <Users className="w-10 h-10 text-brand-500" />,
        title: "Client-Centric Approach",
        desc: "Your vision drives our work – transparent communication, timely delivery.",
    },
    {
        icon: <Zap className="w-10 h-10 text-brand-500" />,
        title: "Fast & Scalable",
        desc: "Solutions that grow with your business – from MVP to enterprise scale.",
    },
];

const stats = [
    { number: "50+", label: "Projects Delivered" },
    { number: "12+", label: "Industries Served" },
    { number: "98%", label: "Client Satisfaction" },
    { number: "3+", label: "Years of Excellence" },
];

export default function AboutContent() {
    return (
        <main>
            {/* Hero — theme-reactive */}
            <Section tone="light" size="lg" animate={false} className="relative pt-32 md:pt-40 overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('/images/tech-pattern.jpg')] bg-repeat" />
                <div className="relative z-10 max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
                            Building the Future,<br />
                            <span className="text-brand-600 dark:text-brand-400">One Line of Code at a Time</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-content-muted mb-10 max-w-3xl mx-auto">
                            LUSHAK DATA SYSTEMS is a registered Nigerian software development firm dedicated to creating elegant, powerful, and scalable digital solutions for businesses across industries.
                        </p>
                        <div className="flex flex-wrap justify-center gap-6">
                            <Button href="/contact">
                                Start Your Project
                            </Button>
                            <Button href="/services" variant="secondary">
                                Explore Services
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </Section>

            {/* Stats */}
            <Section tone="light">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.7 }}
                        >
                            <Stat number={stat.number} label={stat.label} />
                        </motion.div>
                    ))}
                </div>
            </Section>

            {/* Who We Are */}
            <Section tone="muted" size="lg">
                <div className="max-w-5xl mx-auto">
                    <SectionHeading title="Who We Are" />

                    <p className="text-lg md:text-xl leading-relaxed text-content-muted text-center mb-16 max-w-4xl mx-auto -mt-8">
                        LUSHAK DATA SYSTEMS is a passionate team of software engineers, designers, and problem-solvers based in Nigeria. Founded with a mission to bridge the gap between great ideas and powerful digital realities, we specialize in custom website development, cross-platform mobile applications, and tailored data systems that help businesses thrive in the digital age.
                    </p>

                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="relative w-full aspect-[4/3] rounded-2xl shadow-2xl overflow-hidden">
                                <Image
                                    src="/images/team-coding.jpg"
                                    alt="LUSHAK Data Systems Team"
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                />
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="space-y-6"
                        >
                            <h3 className="text-3xl font-bold text-content">Our Mission</h3>
                            <p className="text-lg text-content-muted leading-relaxed">
                                To deliver high-quality, innovative, and affordable software solutions that empower businesses to succeed in a fast-changing digital world.
                            </p>

                            <h3 className="text-3xl font-bold text-content mt-10">Our Vision</h3>
                            <p className="text-lg text-content-muted leading-relaxed">
                                To become the most trusted software development partner in Africa and beyond, known for excellence, integrity, and measurable business impact.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </Section>

            {/* Core Values */}
            <Section tone="light" size="lg">
                <SectionHeading title="Our Core Values" />

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {values.map((value, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.7 }}
                        >
                            <Card className="p-8 text-center h-full">
                                <div className="mb-6 flex justify-center">{value.icon}</div>
                                <h3 className="text-2xl font-bold mb-4 text-content">{value.title}</h3>
                                <p className="text-content-muted">{value.desc}</p>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </Section>

            {/* CTA — brand-gradient band, intentionally fixed in both themes (see globals.css token comments) */}
            <Section tone="dark" size="lg" className="bg-gradient-cta text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold mb-8"
                >
                    Ready to Build Something Great?
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto opacity-90"
                >
                    Let&apos;s turn your vision into reality with powerful, elegant software solutions.
                </motion.p>
                <Button href="/contact" variant="inverse">
                    Get in Touch Today
                </Button>
            </Section>
        </main>
    );
}
