import { ContactForm } from "@/components/Contact/ContactForm";
import { InfosSection } from "@/components/Contact/InfosSection";

export default function Contact() {
  return (
    <section className="px-8 w-full">
      <div className="mb-10 md:mb-20">
        <h1 className="font-header font-bold text-4xl md:text-6xl">
          Parlons de votre projet
        </h1>
        <div className="h-1 w-24 bg-primary mt-4" />
      </div>
      <div className="flex flex-col md:flex-row">
        <ContactForm />
        <InfosSection />
      </div>
    </section>
  );
}
