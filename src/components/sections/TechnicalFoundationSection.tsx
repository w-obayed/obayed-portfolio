import {
  TECHNICAL_FOUNDATION_COPY,
  TECHNICAL_FOUNDATION_GROUPS,
} from "@/data/services";
import { EditorialReveal } from "@/components/ui/EditorialReveal";
import { SectionShell } from "@/components/ui/SectionShell";
import { SpecLedger } from "@/components/ui/SpecLedger";
import { TechnicalArchitectureDiagram } from "@/components/sections/TechnicalArchitectureDiagram";

export function TechnicalFoundationSection() {
  return (
    <SectionShell
      id="technical"
      kicker={TECHNICAL_FOUNDATION_COPY.kicker}
      heading={TECHNICAL_FOUNDATION_COPY.heading}
      intro={TECHNICAL_FOUNDATION_COPY.intro}
    >
      <EditorialReveal>
        <SpecLedger columns={TECHNICAL_FOUNDATION_GROUPS} />
      </EditorialReveal>

      <div className="mt-8 md:mt-10">
        <EditorialReveal delay={0.06}>
          <TechnicalArchitectureDiagram />
        </EditorialReveal>
      </div>
    </SectionShell>
  );
}
