"use client";

import { useEffect } from "react";
import { Button, Section } from "@/components/ui";

export default function ErrorBoundary({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error("Unhandled application error:", error);
    }, [error]);

    return (
        <Section tone="light" size="lg" className="pt-40 md:pt-48 text-center min-h-screen">
            <p className="text-error font-bold text-lg mb-4">Something went wrong</p>
            <h1 className="text-4xl md:text-5xl font-bold text-content mb-6">We hit a snag</h1>
            <p className="text-content-muted text-lg max-w-xl mx-auto mb-10">
                An unexpected error occurred while loading this page. You can try again, or head back home.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
                <Button onClick={reset}>Try Again</Button>
                <Button href="/" variant="secondary">
                    Back to Home
                </Button>
            </div>
        </Section>
    );
}
