import type { Metadata } from "next";
import AboutContent from "@/components/AboutContent";

export const metadata: Metadata = {
    title: "About Us",
    description:
        "LUSHAK DATA SYSTEMS is a registered Nigerian software development firm building elegant, scalable web and mobile solutions for businesses across industries.",
};

export default function About() {
    return <AboutContent />;
}
