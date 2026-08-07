import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
    title: "Contact Us",
    description:
        "Have a project or files to share? Get in touch with LUSHAK DATA SYSTEMS — we reply within 24 hours.",
};

export default function Contact() {
    return <ContactForm />;
}
