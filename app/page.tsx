import { Header } from "@/components/header-1";
import { HeroSection, LogosSection, TerminalDemoSection } from "@/components/hero-1";
import RuixenBentoCards from "@/components/ruixen-bento-cards";
import DownloadSection from "@/components/download-section";
import { HandWrittenTitle } from "@/components/ui/hand-writing-text";
import TestimonialSection from "@/components/testimonial";
import { FAQAutoAccordion } from "@/components/ruixen/faq-auto-accordion";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-zinc-900">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <LogosSection />
        <TerminalDemoSection />
        <RuixenBentoCards />
        <DownloadSection />
        <HandWrittenTitle 
          title="100% Offline. Zero Overhead." 
          subtitle="Audit local containers, exposed baseline variables, and network configurations in milliseconds."
        />
        <TestimonialSection />
        <FAQAutoAccordion 
          title="Frequently Asked Questions" 
          subtitle="Everything you need to know about local-first security auditing."
        />
      </main>
      <Footer />
    </div>
  );
}
