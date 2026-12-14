import { HeroSection } from '@/components/HeroSection';
import { VelocityMarquee } from '@/components/VelocityMarquee';
import { ServicesHorizontal } from '@/components/ServicesHorizontal';
import { ShowreelPortal } from '@/components/ShowreelPortal';
import { CasesShowcase } from '@/components/CasesShowcase';
import { Engine365Section } from '@/components/Engine365Section';
import { FooterReveal } from '@/components/FooterReveal';

export default function HomePage() {
  return (
    <div className="relative bg-[#050507]">
      {/* Solid Foreground Curtain Sliding Up to Reveal Sticky Monumental Footer */}
      <main className="relative z-10 border-b border-white/[0.1] bg-[#050507] shadow-[0_32px_90px_rgba(0,0,0,0.95)]">
        <HeroSection />
        <VelocityMarquee />
        <ServicesHorizontal />
        <ShowreelPortal />
        <CasesShowcase />
        <Engine365Section />
      </main>

      {/* Fixed Monumental Curtain Footer */}
      <FooterReveal />
    </div>
  );
}
