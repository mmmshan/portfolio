export interface ExperienceItem {
  company: string
  role: string
  period: string
  bullets: string[]
}

export const experience: ExperienceItem[] = [
  {
    company: "The Washington Post",
    role: "Chief AI Officer",
    period: "June 2025 – Present",
    bullets: [
      "Leads AI strategy and governance across editorial, product, and business operations",
      "Drives responsible AI adoption to enhance audience engagement and optimize subscription and advertising revenue",
      "Oversees the WP Incubator for AI-driven product development",
    ],
  },
  {
    company: "The Washington Post",
    role: "Head of Data and AI",
    period: "July 2021 – June 2025",
    bullets: [
      "Built and led the data science and AI/ML organization across the Post",
      "Developed a reinforcement learning-based dynamic paywall model, achieving a 20% increase in customer lifetime value vs. traditional paywall",
      "Established company-wide AI policy guidelines covering data sensitivity, tool usage, and responsible deployment",
      "Shipped AI-powered products including personalized podcast experiences and automated editorial tools",
    ],
  },
  {
    company: "The Washington Post",
    role: "Engineering Director, Data Science & AI",
    period: "Prior to July 2021",
    bullets: [
      "Led early data science and ML engineering efforts within the Post's technology organization",
    ],
  },
  {
    company: "Marriott International",
    role: "Vice President, Advanced Data Science",
    period: "Dates TBD",
    bullets: [
      "Led advanced data science practice across the enterprise",
      "Developed AI/ML tools to enhance customer experiences and drive business growth",
    ],
  },
  {
    company: "Persistent Systems",
    role: "Analytics Practice",
    period: "Dates TBD",
    bullets: ["Led analytics and data science engagements for enterprise clients"],
  },
  {
    company: "Sears Holdings Corporation",
    role: "Machine Learning",
    period: "Dates TBD",
    bullets: ["Built machine learning models for retail applications"],
  },
]
