import { Button } from "@/components/ui/Button";
import { SectionShell } from "@/components/ui/SectionShell";
import { OpenInquiryButton } from "@/components/sections/inquiry/OpenInquiryButton";

export default function NotFound() {
  return (
    <main>
      <SectionShell
        borderTop={false}
        kicker="404 · PAGE NOT FOUND"
        heading="The Page You Requested Could Not Be Found."
        headingAs="h1"
        intro="The URL may have moved or is not available. Return to the homepage to explore services, selected work, or send a project inquiry."
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button href="/" variant="primary" size="lg">
            Return to Homepage
          </Button>
          <OpenInquiryButton variant="secondary" size="lg">
            Discuss Your Project
          </OpenInquiryButton>
        </div>
      </SectionShell>
    </main>
  );
}
