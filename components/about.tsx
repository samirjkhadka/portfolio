"use client";
import { motion } from "framer-motion";
import SectionHeading from "./sectionHeading";
import { useSectionInView } from "@/lib/hooks";

const About = () => {
  const { ref } = useSectionInView("About");
  return (
    <motion.section
      id="about"
      ref={ref}
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      className="mb-28 max-w-180 text-center leading-8 sm:mb-40 scroll-mt-28"
    >
      <SectionHeading> About Me </SectionHeading>

      <p className="mb-3">
        I help teams ship payment products that people trust with their money.
        For over five years I&apos;ve delivered regulated fintech in Nepal as a{" "}
        <strong>project manager and product owner</strong>: mobile wallets, QR
        payments, merchant onboarding, and agent banking that brings basic
        banking to towns without a bank branch.
      </p>
      <p className="mb-3">
        As <strong>Principal Project Manager at WEPAY</strong>, I set product
        direction and owned the lifecycle end to end:{" "}
        <strong>
          user stories, backlog prioritisation, Scrum ceremonies and Nepal
          Rastra Bank compliance
        </strong>
        , without slowing delivery. At <strong>Digi Hub</strong> I led a 30+
        person cross-functional team whose PSP platforms grew the{" "}
        <strong>customer base by 40% and revenue by 25%</strong>.
      </p>
      <p className="mb-3">
        I hold an{" "}
        <strong>
          M.Sc. in Business Information Systems (University of Bedfordshire,
          UK)
        </strong>{" "}
        and I&apos;m technically fluent. I can read and write code, which
        helps me work closely with engineers on estimates, risks and
        architecture. Today I&apos;m founder and product owner of{" "}
        <strong>Nepali Homestays</strong>, a booking marketplace for authentic
        local stays.
      </p>
      <p className="mb-3">
        <strong>Open to:</strong> ICT / Technical Project Manager and Product
        Owner / Manager roles in fintech, payments or SaaS, remote or with
        relocation.
      </p>
    </motion.section>
  );
};

export default About;
