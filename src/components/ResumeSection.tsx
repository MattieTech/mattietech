"use client";

import { FileText, CheckCircle2 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import DownloadResumeButton from "./DownloadResumeButton";
import { MotionCard } from "./MotionPrimitives";
import { education, profile } from "@/lib/data";

const CV_SECTIONS = [
  {
    label: "Education",
    value: `${education.program} · ${education.school} (${education.level}, ${education.cgpa} CGPA)`,
  },
  {
    label: "Technical Focus",
    value:
      "Python, TypeScript, JavaScript, React, Next.js, Django, DRF, PostgreSQL, Supabase, Agentic AI",
  },
  {
    label: "Previous Experience",
    value:
      "Airtel Telecommunications Network (~5 yrs Sales Rep / Merchant) & SmartCash Payment Service Bank (SPB)",
  },
  {
    label: "Leadership & Activities",
    value:
      "Director of Publicity & Media (NACOS CUSTECH First Exco), Assistant Course Rep, Kogi Innovation Hackathon",
  },
];

export default function ResumeSection() {
  return (
    <section id="resume" className="py-24 md:py-32 scroll-mt-16 bg-bone text-espresso">
      <div className="container-content">
        <SectionHeading
          icon={FileText}
          index="08"
          eyebrow="CURRICULUM VITAE"
          title="DOWNLOAD MY CV."
          description="Concise summary of education, projects, Airtel/SmartCash experience, and leadership."
          tone="bone"
        />

        <MotionCard
          spotlightColor="rgba(210, 255, 0, 0.18)"
          tilt={3}
          className="rounded-[14px] bg-white text-espresso p-7 sm:p-10 card-tactile grid lg:grid-cols-[1.25fr_0.75fr] gap-8 items-center"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-blush-crimson font-semibold">
              <CheckCircle2 size={14} />
              <span>UPDATED PDF · VERIFIED PROFILE</span>
            </div>
            <h3 className="font-caps text-5xl sm:text-6xl leading-none text-espresso">
              {profile.name} / CV
            </h3>

            <dl className="space-y-3 pt-2">
              {CV_SECTIONS.map((s) => (
                <div
                  key={s.label}
                  className="grid sm:grid-cols-[160px_1fr] gap-1 sm:gap-4 text-sm"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-espresso font-semibold pt-0.5">
                    ・ {s.label}
                  </dt>
                  <dd className="text-espresso-muted">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-[14px] bg-olive text-bone p-6 flex flex-col items-start justify-between gap-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-lime-acid">
                ・ DOCUMENT_FORMAT
              </p>
              <p className="font-display font-bold text-lg mt-1">Matthew-Aliu-Resume.pdf</p>
              <p className="text-xs text-paper-muted mt-1 leading-relaxed">
                Clean, ATS-friendly PDF prepared for internships, engineering applications,
                hackathons, and scholarship reviews.
              </p>
            </div>
            <DownloadResumeButton variant="primary" label="Download CV (PDF)" className="w-full" />
          </div>
        </MotionCard>
      </div>
    </section>
  );
}
