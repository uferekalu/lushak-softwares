import type { Metadata } from "next";
import { Section } from "@/components/ui";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: "How LUSHAK DATA SYSTEMS collects, uses, and protects information submitted through this website.",
};

export default function PrivacyPolicy() {
    return (
        <Section tone="light" size="lg" className="pt-32 md:pt-40">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-bold text-content mb-4">Privacy Policy</h1>
                <p className="text-content-muted mb-10">Last updated: August 2026</p>

                <div className="space-y-8 text-content-muted leading-relaxed">
                    <section>
                        <h2 className="text-2xl font-semibold text-content mb-3">1. Information We Collect</h2>
                        <p>
                            When you submit our contact form, we collect the information you provide directly:
                            your name, email address, phone number (if given), subject, message, and any files
                            you choose to attach. We do not collect this information anywhere else on the site.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold text-content mb-3">2. How We Use It</h2>
                        <p>
                            Submitted information is used solely to respond to your inquiry — it is emailed
                            directly to our team via our contact mailbox. We do not sell, rent, or share your
                            information with third parties for marketing purposes.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold text-content mb-3">3. Spam Protection</h2>
                        <p>
                            Our contact form uses Google reCAPTCHA to prevent automated abuse. Use of reCAPTCHA
                            is subject to the{" "}
                            <a
                                href="https://policies.google.com/privacy"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-brand-600 hover:text-brand-700 underline"
                            >
                                Google Privacy Policy
                            </a>{" "}
                            and{" "}
                            <a
                                href="https://policies.google.com/terms"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-brand-600 hover:text-brand-700 underline"
                            >
                                Terms of Service
                            </a>
                            .
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold text-content mb-3">4. Data Retention</h2>
                        <p>
                            Contact submissions are retained only as long as needed to respond to and resolve
                            your inquiry, after which they may be deleted from our mailbox.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold text-content mb-3">5. Your Rights</h2>
                        <p>
                            You may request access to, correction of, or deletion of any personal information you
                            have submitted to us by emailing{" "}
                            <a
                                href="mailto:info@lushaksoftwaresystems.com"
                                className="text-brand-600 hover:text-brand-700 underline"
                            >
                                info@lushaksoftwaresystems.com
                            </a>
                            .
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold text-content mb-3">6. Contact</h2>
                        <p>
                            Questions about this policy can be sent to{" "}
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
                        This is a general-purpose policy for a small business site. If your data-handling needs
                        grow more complex, have this reviewed by legal counsel.
                    </p>
                </div>
            </div>
        </Section>
    );
}
