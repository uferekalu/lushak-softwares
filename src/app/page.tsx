import Hero from "@/components/Hero";
import ServicesOverview from "@/components/ServicesOverview";
import ContactForm from "@/components/ContactForm";
import { Section } from "@/components/ui";

export default function Home() {
  return (
    <main className="pt-16">
      <Hero />
      <Section tone="light">
        <ServicesOverview />
      </Section>
      <ContactForm />
    </main>
  );
}
