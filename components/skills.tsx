"use client";
import { useSectionInView } from "@/lib/hooks";
import React from "react";
import SectionHeading from "./sectionHeading";
import { motion } from "framer-motion";
import { skillGroups } from "@/lib/data";

const fadeInAnimationVariants = {
  initial: {
    opacity: 0,
    y: 100,
  },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.05 * index,
    },
  }),
};

const Skills = () => {
  const { ref } = useSectionInView("Skills");
  return (
    <section
      id="skills"
      className="mb-28 max-w-212 scroll-mt-28 text-center sm:mb-40"
      ref={ref}
    >
      <SectionHeading>Skills</SectionHeading>
      <div className="space-y-12">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h3 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white/90">
              {group.title}
            </h3>
            <ul className="flex flex-wrap justify-center gap-2 text-lg text-gray-800">
              {group.skills.map((skill, index) => (
                <motion.li
                  key={skill}
                  variants={fadeInAnimationVariants}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  custom={index}
                  className="bg-white border border-black/10 rounded-xl px-5 py-3 dark:bg-white/10 dark:text-white/60"
                >
                  {skill}
                </motion.li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
