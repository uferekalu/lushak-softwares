import type { Metadata } from "next";
import { Section } from "@/components/ui";

export const metadata: Metadata = {
    title: "Terms & Conditions",
    description: "The terms governing use of the LUSHAK DATA SYSTEMS website and engagement of our services.",
};

export default function TermsAndConditions() {
    return (
        <Section tone="light" size="lg" className="pt-32 md:pt-40">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-bold text-content mb-4">Terms & Conditions</h1>
                <p className="text-content-muted mb-10">Last updated: August 2026</p>

                <div className="space-y-8 text-content-muted leading-relaxed">
                    <section>
                        <h2 className="text-2xl font-semibold text-content mb-3">1. About This Site</h2>
                        <p>
                            This website is operated by LUSHAK DATA SYSTEMS, a registered Nigerian software
                            development firm. By using this site, you agree to these terms.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold text-content mb-3">2. Website Content</h2>
                        <p>
                            Content on this site — including service descriptions, portfolio case studies, and
                            company information — is provided for general informational purposes and does not
                            constitute a binding offer. Project scope, timelines, and pricing are agreed separately
                            per engagement.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold text-content mb-3">3. Contact Form Use</h2>
                        <p>
                            The contact form is intended for genuine project inquiries. Automated submissions,
                            spam, or abusive use of the form or its file-upload feature is prohibited and may be
                            blocked. See our{" "}
                            <a href="/privacy" className="text-brand-600 hover:text-brand-700 underline">
                                Privacy Policy
                            </a>{" "}
                            for how submitted information is handled.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold text-content mb-3">4. Intellectual Property</h2>
                        <p>
                            All site content, branding, and portfolio materials are the property of LUSHAK DATA
                            SYSTEMS or the respective project owners, and may not be reproduced without permission.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold text-content mb-3">5. Limitation of Liability</h2>
                        <p>
                            This website and its content are provided &quot;as is&quot; without warranties of any
                            kind. LUSHAK DATA SYSTEMS is not liable for any indirect or consequential loss arising
                            from use of this site.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold text-content mb-3">6. Contact</h2>
                        <p>
                            Questions about these terms can be sent to{" "}
                            <a
                                href="mailto:info@lushaksoftwaresystems.com"
                                className="text-brand-600 hover:text-brand-700 underline"
                            >
                                info@lushaksoftwaresystems.com
                            </a>
                            .
                        </p>
                    </section>

                    <p className="text-sm italic pt-4 border-t border-border">
                        This is a general-purpose terms page for a small business site. If your service engagements
                        grow more complex, have this reviewed by legal counsel and paired with signed client
                        contracts.
                    </p>
                </div>
            </div>
        </Section>
    );
}
