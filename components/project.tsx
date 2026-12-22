"use client";
import { projectsData } from "@/lib/data";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type ProjectProps = (typeof projectsData)[number];

export default function Project(props: ProjectProps) {
  const { title, role, description, tags } = props;
  const link = "link" in props ? props.link : undefined;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1.33 1"],
  });
  const scaleProgress = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgress = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  return (
    <motion.div
      ref={ref}
      style={{ scale: scaleProgress, opacity: opacityProgress }}
      className="group mb-3 sm:mb-8 last:mb-0"
    >
      <section className="bg-gray-100 max-w-2xl border border-black/5 rounded-lg overflow-hidden px-6 py-6 sm:px-10 sm:py-8 hover:bg-gray-200 transition dark:text-white dark:bg-white/10 dark:hover:bg-white/20">
        <h3 className="text-2xl font-semibold">{title}</h3>
        <p className="mt-1 text-sm font-medium text-gray-500 dark:text-white/60">{role}</p>
        <p className="mt-3 leading-relaxed text-gray-700 dark:text-white/70">{description}</p>
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-medium underline">
            Visit site →
          </a>
        )}
        <ul className="flex flex-wrap mt-4 gap-2">
          {tags.map((tag, index) => (
            <li
              className="bg-black/70 px-3 py-1 text-[0.7rem] uppercase tracking-wider text-white rounded-full dark:text-white/70"
              key={index}
            >
              {tag}
            </li>
          ))}
        </ul>
      </section>
    </motion.div>
  );
}
