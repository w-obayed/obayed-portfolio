import { PROCESS_SECTION_COPY, PROCESS_STAGES } from "@/data/process";
import { SectionShell } from "@/components/ui/SectionShell";
import { ProcessTimelineTrack } from "@/components/sections/ProcessTimelineTrack";

export function ProcessSection() {
  return (
    <SectionShell
      id="process"
      kicker={PROCESS_SECTION_COPY.kicker}
      heading={PROCESS_SECTION_COPY.heading}
      intro={PROCESS_SECTION_COPY.intro}
    >
      <ProcessTimelineTrack stages={PROCESS_STAGES} />
    </SectionShell>
  );
}
