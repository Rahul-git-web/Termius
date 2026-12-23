import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/PageContainer";
import { ContactSection } from "@/components/portfolio/ContactSection";

export const metadata: Metadata = {
  title: "Contact Me",
  description:
    "Get in touch with Rahul Yadav for full-stack development inquiries, software engineering roles, or collaborations.",
};

export default function ContactPage() {
  return (
    <PageContainer size="default" className="flex flex-col gap-12 py-8 sm:py-12">
      <ContactSection />
    </PageContainer>
  );
}
