import { experience, type ExperienceItem } from "@/data/experience"
import { projects, type Project } from "@/data/projects"
import { skillGroups, type SkillGroup } from "@/data/skills"

// ── experience ────────────────────────────────────────────────────────────────

describe("experience data", () => {
  it("is a non-empty array", () => {
    expect(Array.isArray(experience)).toBe(true)
    expect(experience.length).toBeGreaterThan(0)
  })

  it("every entry has required fields", () => {
    experience.forEach((item: ExperienceItem) => {
      expect(typeof item.company).toBe("string")
      expect(item.company.length).toBeGreaterThan(0)
      expect(typeof item.role).toBe("string")
      expect(item.role.length).toBeGreaterThan(0)
      expect(typeof item.period).toBe("string")
      expect(Array.isArray(item.bullets)).toBe(true)
      expect(item.bullets.length).toBeGreaterThan(0)
    })
  })

  it("includes Washington Post Chief AI Officer entry", () => {
    const cai = experience.find(
      (e) => e.company === "The Washington Post" && e.role === "Chief AI Officer"
    )
    expect(cai).toBeDefined()
  })
})

// ── projects ──────────────────────────────────────────────────────────────────

describe("projects data", () => {
  it("is a non-empty array", () => {
    expect(Array.isArray(projects)).toBe(true)
    expect(projects.length).toBeGreaterThan(0)
  })

  it("every project has required fields", () => {
    projects.forEach((p: Project) => {
      expect(typeof p.title).toBe("string")
      expect(p.title.length).toBeGreaterThan(0)
      expect(typeof p.description).toBe("string")
      expect(Array.isArray(p.tags)).toBe(true)
      expect(p.tags.length).toBeGreaterThan(0)
      expect(["industry", "research", "patent"]).toContain(p.type)
    })
  })

  it("optional github and demo fields are strings when present", () => {
    projects.forEach((p: Project) => {
      if (p.github !== undefined) expect(typeof p.github).toBe("string")
      if (p.demo !== undefined) expect(typeof p.demo).toBe("string")
    })
  })

  it("contains the RL dynamic paywall project", () => {
    const paywall = projects.find((p) => p.title.includes("Dynamic Paywall"))
    expect(paywall).toBeDefined()
    expect(paywall?.type).toBe("industry")
  })

  it("contains at least one patent entry", () => {
    const patents = projects.filter((p) => p.type === "patent")
    expect(patents.length).toBeGreaterThanOrEqual(1)
  })
})

// ── skills ────────────────────────────────────────────────────────────────────

describe("skillGroups data", () => {
  it("is a non-empty array", () => {
    expect(Array.isArray(skillGroups)).toBe(true)
    expect(skillGroups.length).toBeGreaterThan(0)
  })

  it("every group has a label and at least one skill", () => {
    skillGroups.forEach((g: SkillGroup) => {
      expect(typeof g.label).toBe("string")
      expect(g.label.length).toBeGreaterThan(0)
      expect(Array.isArray(g.skills)).toBe(true)
      expect(g.skills.length).toBeGreaterThan(0)
    })
  })

  it("ML / AI group includes Reinforcement Learning", () => {
    const mlGroup = skillGroups.find((g) => g.label === "ML / AI")
    expect(mlGroup).toBeDefined()
    expect(mlGroup?.skills).toContain("Reinforcement Learning")
  })
})
