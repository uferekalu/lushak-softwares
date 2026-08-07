import type { Metadata } from "next";
import ServicesContent from "@/components/ServicesContent";

export const metadata: Metadata = {
    title: "Services",
    description:
        "Custom web development, cross-platform mobile apps, backend & API development, and cloud architecture — tailored solutions for e-commerce, fintech, logistics, real estate and more.",
};

export default function Services() {
    return <ServicesContent />;
}
