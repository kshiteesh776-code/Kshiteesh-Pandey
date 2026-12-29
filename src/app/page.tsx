"use client";

import { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Navbar } from "@/components/Navbar/Navbar";
import { Hero } from "@/components/Hero/Hero";
import { Doors } from "@/components/Doors/Doors";
import { Loader } from "@/components/ui/Loader";
import { MotionLayer } from "@/components/ui/MotionLayer";
import { ThemeRope } from "@/components/ui/ThemeRope";
import { Layers } from "@/components/Layers/Layers";
import { Projects } from "@/components/Projects/Projects";
import { ExperienceSkills } from "@/components/Experience/ExperienceSkills";
import { People } from "@/components/People/People";
import { Contact } from "@/components/Contact/Contact";
import { Footer } from "@/components/Footer/Footer";
import { CaseStudyModal } from "@/components/ui/CaseStudyModal";
import { CopyToast, IdentityModal } from "@/components/ui/ContactModal";
import { registerGsap } from "@/animations/motion";
import { PROFILE, type ProjectItem } from "@/data/portfolio";

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [identityOpen, setIdentityOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    registerGsap();
  }, []);

  const handleCopyEmail = useCallback(() => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Loader />
      <MotionLayer />
      <CustomCursor />
      <Navbar />
      <ThemeRope />

      <main>
        <Hero />
        <Doors />
        <Projects onSelectProject={setSelectedProject} />
        <Layers />
        <ExperienceSkills />
        <People />
        <Contact
          onOpenIdentity={() => setIdentityOpen(true)}
          onCopyEmail={handleCopyEmail}
        />
      </main>

      <Footer onOpenIdentity={() => setIdentityOpen(true)} />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <IdentityModal
        open={identityOpen}
        onClose={() => setIdentityOpen(false)}
      />
      <CopyToast visible={copied} label={`Copied ${PROFILE.email}`} />
    </MotionConfig>
  );
}
