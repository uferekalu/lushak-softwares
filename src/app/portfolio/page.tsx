import type { Metadata } from "next";
import PortfolioContent from "@/components/PortfolioContent";

export const metadata: Metadata = {
    title: "Portfolio",
    description:
        "A curated showcase of digital products LUSHAK DATA SYSTEMS has built — real projects that scale to thousands of users and generate measurable business value.",
};

export default function Portfolio() {
    return <PortfolioContent />;
}
