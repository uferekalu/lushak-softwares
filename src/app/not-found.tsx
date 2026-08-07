import type { Metadata } from "next";
import { Button, Section } from "@/components/ui";

export const metadata: Metadata = {
    title: "Page Not Found",
};

export default function NotFound() {
    return (
        <Section tone="light" size="lg" className="pt-40 md:pt-48 text-center min-h-screen">
            <p className="text-brand-600 font-bold text-lg mb-4">404</p>
            <h1 className="text-4xl md:text-5xl font-bold text-content mb-6">Page not found</h1>
            <p className="text-content-muted text-lg max-w-xl mx-auto mb-10">
                The page you&apos;re looking for doesn&apos;t exist or may have moved.
            </p>
            <Button href="/">Back to Home</Button>
        </Section>
    );
}
