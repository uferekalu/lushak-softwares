"use client";

import { useState } from "react";
import Link from "next/link";
import {
    motion,
    AnimatePresence,
    useScroll,
    useMotionValueEvent,
} from "framer-motion";
import { usePathname } from "next/navigation";
import { Container, Logo, ThemeToggle } from "@/components/ui";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Contact", href: "/contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [hidden, setHidden] = useState(false);
    const pathname = usePathname();
    const { scrollY } = useScroll();

    // Close the mobile menu on navigation, computed during render (not an
    // effect) by tracking the previous pathname — avoids an extra render pass.
    const [lastPathname, setLastPathname] = useState(pathname);
    if (pathname !== lastPathname) {
        setLastPathname(pathname);
        setIsOpen(false);
    }

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious() ?? 0;
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }
    });

    const toggleMenu = () => setIsOpen(!isOpen);

    const lineVariants = {
        closed: { rotate: 0, y: 0, opacity: 1 },
        open: (i: number) => ({
            rotate: i === 1 ? 45 : -45,
            y: i === 1 ? 6 : -6,
            opacity: i === 2 ? 0 : 1,
            transition: { duration: 0.35 },
        }),
    };

    const menuVariants = {
        closed: { x: "100%", opacity: 0 },
        open: {
            x: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 300,
                damping: 40,
                when: "beforeChildren",
                staggerChildren: 0.07,
            } as const,
        },
    } as const;

    const itemVariants = {
        closed: { x: 20, opacity: 0 },
        open: { x: 0, opacity: 1 },
    } as const;

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: hidden ? -100 : 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-surface/95 border-b border-border shadow-xl"
            >
                <Container className="py-5 md:py-6 flex items-center justify-between">
                    <Link href="/" className="inline-flex items-center gap-2.5 md:gap-3">
                        <Logo />
                        <span className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight text-content">
                            <span className="text-brand-500">LUSHAK</span> DATA
                        </span>
                    </Link>

                    <div className="hidden lg:flex items-center space-x-10 xl:space-x-12">
                        {navLinks.map((link) => {
                            const isActive =
                                pathname === link.href ||
                                (link.href !== "/" && pathname.startsWith(link.href));

                            return (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className={`
                    group relative text-lg font-semibold transition-colors duration-300
                    ${isActive ? "text-content" : "text-content-muted hover:text-content"}
                  `}
                                >
                                    {link.name}
                                    <span
                                        className={`
                      absolute left-0 bottom-[-8px] h-[3px] bg-brand-500 rounded-full
                      transition-all duration-400 ease-out
                      ${isActive ? "w-full" : "w-0 group-hover:w-full"}
                    `}
                                    />
                                </Link>
                            );
                        })}
                    </div>

                    <div className="flex items-center gap-2 lg:gap-4">
                        <ThemeToggle className="hidden lg:inline-flex" />

                        <button
                            onClick={toggleMenu}
                            className="lg:hidden text-content focus:outline-none"
                            aria-label="Toggle menu"
                        >
                            <motion.div
                                animate={isOpen ? "open" : "closed"}
                                className="flex flex-col justify-center items-center w-8 h-8 space-y-1.5"
                            >
                                {[0, 1, 2].map((i) => (
                                    <motion.span
                                        key={i}
                                        custom={i}
                                        variants={lineVariants}
                                        className="w-7 h-0.5 bg-content rounded-full origin-center"
                                    />
                                ))}
                            </motion.div>
                        </button>
                    </div>
                </Container>
            </motion.nav>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial="closed"
                        animate="open"
                        exit="closed"
                        variants={menuVariants}
                        className="fixed inset-0 z-40 lg:hidden bg-surface/98 backdrop-blur-sm pt-20"
                    >
                        <Container>
                            <div className="flex flex-col space-y-8 text-2xl font-medium">
                                {navLinks.map((link) => {
                                    const isActive =
                                        pathname === link.href ||
                                        (link.href !== "/" && pathname.startsWith(link.href));

                                    return (
                                        <motion.div key={link.name} variants={itemVariants}>
                                            <Link
                                                href={link.href}
                                                className={`
                          block py-3 transition-all duration-300
                          ${isActive ? "text-brand-500 font-semibold" : "text-content hover:text-brand-500"}
                        `}
                                                onClick={() => setIsOpen(false)}
                                            >
                                                {link.name}
                                            </Link>
                                        </motion.div>
                                    );
                                })}
                            </div>

                            <motion.div variants={itemVariants} className="mt-10 flex items-center gap-4">
                                <ThemeToggle className="bg-surface-muted" />
                                <span className="text-content-muted text-sm">Toggle theme</span>
                            </motion.div>

                            <motion.div variants={itemVariants} className="mt-8">
                                <p className="text-content-muted text-sm mb-2">Reach out directly</p>
                                <a
                                    href="mailto:info@lushaksoftwaresystems.com"
                                    className="text-brand-500 hover:text-brand-600 transition"
                                >
                                    info@lushaksoftwaresystems.com
                                </a>
                            </motion.div>
                        </Container>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
