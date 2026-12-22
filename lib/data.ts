import React from "react";
import { LuBriefcase } from "react-icons/lu";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Work",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

// Profile links: fill in linkedin once your custom URL is set; empty values are hidden.
export const profileLinks = {
  linkedin: "",
  github: "https://github.com/samirjkhadka",
  cvProductOwner: "/Samir_Khadka_CV_Product_Owner.pdf",
  cvProjectManager: "/Samir_Khadka_CV_ICT_Project_Manager.pdf",
} as const;

export const experiencesData = [
  {
    title: "Founder & Product Owner",
    location: "Nepali Homestays · Kathmandu",
    description:
      "Founded and lead a marketplace connecting travellers with local homestay hosts. Own product strategy, user research, roadmap and backlog across the web platform, guest & host mobile app and admin back-office. Integrated multiple payment gateways (Stripe, Khalti, OnePG) and manage delivery end to end.",
    icon: React.createElement(LuBriefcase),
    date: "2024 – Present",
  },
  {
    title: "Principal Project Manager",
    location: "WEPAY Pvt Ltd · Kathmandu",
    description:
      "Set product direction and led cross-functional teams delivering regulated payment products: mobile wallet, QR payments, agent banking, merchant onboarding and utility bill payments. Acted as Product Owner (user stories, backlog prioritisation, Scrum ceremonies) and kept every release compliant with Nepal Rastra Bank (NRB) PSP regulations.",
    icon: React.createElement(LuBriefcase),
    date: "Feb 2024 – Jan 2025",
  },
  {
    title: "Project Manager",
    location: "Digi Hub Pvt Ltd · Kathmandu",
    description:
      "Led a 30+ person cross-functional team delivering payment service provider (PSP) platforms that grew the customer base by 40% and revenue by 25%. Owned product requirements, roadmap and release planning, and ran user research to drive continuous improvement.",
    icon: React.createElement(LuBriefcase),
    date: "Jul 2022 – Jan 2024",
  },
  {
    title: "Project Manager",
    location: "WEPAY Pvt Ltd · Kathmandu",
    description:
      "Led delivery of secure, compliant payment systems, aligning business goals, engineering execution and regulatory requirements, and helped build the foundation for fintech products serving urban and rural Nepal.",
    icon: React.createElement(LuBriefcase),
    date: "Mar 2020 – Jun 2022",
  },
] as const;

export const projectsData = [
  {
    title: "Agent Banking & Digital Payments",
    role: "Principal Project Manager / Product Owner · WEPAY",
    description:
      "Delivered regulated payment products for a licensed PSP: mobile wallet, QR payments, agent banking that brings basic banking to towns without a branch, merchant onboarding and utility bill payments, all within Nepal Rastra Bank compliance.",
    tags: ["Product Ownership", "Scrum", "NRB Compliance", "Fintech"],
  },
  {
    title: "PSP Platform Growth",
    role: "Project Manager · Digi Hub",
    description:
      "Led a 30+ person cross-functional team delivering payment service provider platforms. Owned requirements, roadmap and releases; the platforms grew the customer base by 40% and revenue by 25%.",
    tags: ["Delivery Leadership", "Roadmapping", "Release Management", "Payments"],
  },
  {
    title: "Nepali Homestays",
    role: "Founder & Product Owner",
    description:
      "A booking marketplace connecting travellers with authentic local hosts: web platform, guest & host mobile app, admin back-office and multi-gateway payments (Stripe, Khalti, OnePG). I own strategy, research, roadmap and delivery.",
    tags: ["Marketplace", "Product Strategy", "User Research", "Payments"],
    link: "https://www.nepalihomestaybooking.com",
  },
] as const;

export const skillGroups = [
  {
    title: "Project & Product Leadership",
    skills: [
      "Project Planning & Delivery",
      "Product Ownership",
      "Roadmapping & Prioritisation",
      "Backlog Management",
      "User Stories & Acceptance Criteria",
      "Agile / Scrum",
      "Risk & Release Management",
      "Stakeholder & Vendor Management",
      "Cross-Functional Team Leadership (30+)",
      "User Research & Discovery",
      "KPIs & OKRs",
    ],
  },
  {
    title: "Fintech Domain",
    skills: [
      "Mobile Wallets",
      "QR Payments",
      "Agent Banking",
      "Merchant Onboarding",
      "Payment Gateways (Stripe, Khalti, OnePG)",
      "Regulatory Compliance (NRB / PSP)",
    ],
  },
  {
    title: "Tools",
    skills: ["Jira & Confluence", "Linear", "Notion", "Asana", "Miro", "Figma", "PostHog"],
  },
  {
    title: "Technical Fluency",
    skills: ["React / Next.js", "Node.js", "PostgreSQL", "REST APIs", "Flutter"],
  },
] as const;
