export interface SkillGroup {
  label: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    label: "ML / AI",
    skills: [
      "Reinforcement Learning",
      "Deep Learning",
      "NLP",
      "Machine Learning",
      "Recommendation Systems",
      "AI Governance",
    ],
  },
  {
    label: "Python & Data Stack",
    skills: ["Python", "SQL", "Data Mining", "Text Categorization", "Pandas", "NumPy"],
  },
  {
    label: "Domains",
    skills: [
      "Media & Journalism AI",
      "Subscription Optimization",
      "Newsroom Automation",
      "Audience Engagement",
      "Enterprise AI Strategy",
    ],
  },
]
