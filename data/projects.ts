export interface Project {
  title: string
  description: string
  tags: string[]
  github?: string
  demo?: string
  type: "industry" | "research" | "patent"
}

export const projects: Project[] = [
  {
    title: "Dynamic Paywall (RL Model)",
    description:
      "Reinforcement learning model for adaptive paywall optimization at The Washington Post — achieved a 20% increase in customer lifetime value compared to the traditional rule-based paywall.",
    tags: ["Reinforcement Learning", "Python", "ML", "Subscription Optimization"],
    type: "industry",
  },
  {
    title: "Headliner",
    description:
      "Integrated headline suggestion system for newsroom editors, using NLP to generate and rank candidate headlines based on engagement signals.",
    tags: ["NLP", "Python", "ML", "Newsroom AI"],
    type: "industry",
  },
  {
    title: "Domain-Specific Newsbots",
    description:
      "Live automated reporting systems that generate structured news content from data streams, presented at the Computation + Journalism Symposium 2016.",
    tags: ["NLP", "Automation", "Journalism AI"],
    type: "research",
  },
  {
    title: "News Popularity Prediction",
    description:
      "Models for predicting the popularity and peak view-time of news articles, published at SIAM 2016 and IEEE 2016.",
    tags: ["ML", "Data Mining", "Python", "SIAM", "IEEE"],
    type: "research",
  },
  {
    title: "U.S. Patent: Media Popularity Prediction",
    description:
      "Issued patent (2020) covering systems and methods for predicting media content popularity using machine learning signals.",
    tags: ["Patent", "ML", "Media"],
    type: "patent",
  },
  {
    title: "U.S. Patent: Demographic Prediction System",
    description:
      "Issued patent (2013) for a system that infers user demographic attributes from behavioral and interaction data.",
    tags: ["Patent", "ML", "Demographics"],
    type: "patent",
  },
]
