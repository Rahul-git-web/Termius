import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/PageContainer";
import { AboutSection } from "@/components/portfolio/AboutSection";
import { EducationSection } from "@/components/portfolio/EducationSection";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Send } from "lucide-react";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "Learn more about Rahul Yadav's technical background, engineering focus, and full-stack development competencies.",
};

export default function AboutPage() {
  return (
    <PageContainer size="default" className="flex flex-col gap-12 py-8 sm:py-12">
      <AboutSection showCta={false} />
      <EducationSection />

      {/* Page Navigation Call to Action */}
      <div className="pt-6 border-t dark:border-white/[0.08] border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-bold dark:text-white text-slate-900 mb-1">Ready to explore my work?</h3>
          <p className="text-xs dark:text-slate-400 text-slate-600">
            Browse through full-stack projects or get in touch directly.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            href="/projects"
            variant="primary"
            size="md"
            icon={<ArrowRight className="w-4 h-4" />}
            iconPosition="right"
          >
            Explore Projects
          </Button>
          <Button
            href="/contact"
            variant="outline"
            size="md"
            icon={<Send className="w-4 h-4" />}
            iconPosition="right"
          >
            Contact Me
          </Button>
        </div>
      </div>
    </PageContainer>
  );
}
