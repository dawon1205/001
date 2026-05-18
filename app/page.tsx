import React from 'react';
import { HeroSection } from '@/shared/components/HeroSection';
import { ProblemSection } from '@/shared/components/ProblemSection';
import { SolutionSection } from '@/shared/components/SolutionSection';
import { BetaSection } from '@/shared/components/BetaSection';
import { ReportSection } from '@/shared/components/ReportSection';
import { CtaSection } from '@/shared/components/CtaSection';
import { ContactFormSection } from '@/shared/components/ContactFormSection';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <BetaSection />
      <ReportSection />
      <CtaSection />
      <ContactFormSection />
    </main>
  );
}
