/**
 * Portfolio data types and runtime JSON loader.
 *
 * Every word on the site lives in `app/public/data/portfolio.json` (served at `/data/portfolio.json`).
 * Rule for editing: only write what can be backed up. Each project card says where the work came
 * from, what I personally built, and its evidence: a measured result, a verified capability, or a
 * plain statement that evaluation is pending. Never put a goal in the evidence line.
 */

export type Link = { label: string; href: string; note?: string }

export type CaseStudy = {
  /** How it works, in order. */
  steps: { name: string; detail: string }[]
  /** What I personally did. */
  mine: string[]
  /** Parts other people built, when it was a team project. */
  team?: string
  /** What has been measured, or a plain statement that it hasn't. Never a goal. */
  evaluation: string
  limitations: string[]
}

/** One recruiter-friendly card. Keep problem + built + evidence to roughly 50–90 words. */
export type Project = {
  id: string
  title: string
  subtitle: string
  context: string
  status: { label: string; tone: 'done' | 'progress' | 'live' }
  problem: string
  /** One line: what I personally did. */
  contribution: string
  built: string
  evidence: string
  tools: string[]
  links: Link[]
  /** Shown instead of links when the work can't be public. */
  privateNote?: string
  /** Illustration basename in /images/projects (with a -dark variant). Illustrative, not a screenshot. */
  cover: string
  /** A drawn diagram of how the project works, shown instead of the cover. Illustrative, not live. */
  visual?: 'rag' | 'cv' | 'speech' | 'learn'
  /** The expandable case study under the card. Only facts that are backed up; say so when nothing is measured. */
  caseStudy: CaseStudy
  /** A related experiment in the Lab section. */
  lab?: { label: string; href: string }
}

export type SiteInfo = {
  name: string
  url: string
  location: string
  email: string
  github: string
  linkedin: string
  twitter: string
  letterboxd: string
  medium: string
  substack: string
  resume: string
  source: string
}

export type IntroInfo = {
  tagline: string[]
  now: string
  affiliations: { org: string; what: string; when?: string }[]
  summary: string
}

export type SignalFigureInfo = {
  title: string
  caption: string
  stages: { name: string; detail: string }[]
}

export type MoreWorkItem = {
  title: string
  body: string
  context: string
  href: string
}

export type EducationItem = {
  org: string
  role: string
  when: string
}

export type ExperienceItem = {
  company: string
  role: string
  period: string
  location: string
  current?: boolean
  tools: string[]
  highlights: string[]
}

export type SkillGroup = {
  name: string
  items: string[]
}

export type Chapter = {
  year: string
  station: number
  kind: string
  title: string
  org: string
  points: string[]
}

export type NowItem = {
  label: string
  text: string
}

export type PortfolioData = {
  site: SiteInfo
  intro: IntroInfo
  signalFigure: SignalFigureInfo
  projects: Project[]
  archiveProjects: Project[]
  moreWork: MoreWorkItem[]
  education: EducationItem[]
  experiences: ExperienceItem[]
  skillGroups: SkillGroup[]
  chapters: Chapter[]
  now: NowItem[]
}

export let site: SiteInfo = {
  name: '',
  url: '',
  location: '',
  email: '',
  github: '',
  linkedin: '',
  twitter: '',
  letterboxd: '',
  medium: '',
  substack: '',
  resume: '',
  source: '',
}

export let intro: IntroInfo = {
  tagline: [],
  now: '',
  affiliations: [],
  summary: '',
}

export let signalFigure: SignalFigureInfo = {
  title: '',
  caption: '',
  stages: [],
}

export let projects: Project[] = []
export let archiveProjects: Project[] = []
export let moreWork: MoreWorkItem[] = []
export let education: EducationItem[] = []
export let experiences: ExperienceItem[] = []
export let skillGroups: SkillGroup[] = []
export let chapters: Chapter[] = []
export let now: NowItem[] = []

/**
 * Loads portfolio data from `/data/portfolio.json` (or applies a pre-parsed object in tests)
 * and populates the live module exports before the app renders.
 */
export async function loadPortfolioData(
  source: string | PortfolioData = `${import.meta.env?.BASE_URL ?? '/'}data/portfolio.json`,
): Promise<PortfolioData> {
  let data: PortfolioData
  if (typeof source === 'string') {
    const res = await fetch(source)
    if (!res.ok) {
      throw new Error(`Failed to load portfolio data from ${source}: ${res.status} ${res.statusText}`)
    }
    data = (await res.json()) as PortfolioData
    const base = import.meta.env?.BASE_URL ?? '/'
    if (data.site?.resume?.startsWith('/') && !data.site.resume.startsWith(base)) {
      data.site.resume = `${base}${data.site.resume.slice(1)}`
    }
  } else {
    data = source
  }

  site = data.site
  intro = data.intro
  signalFigure = data.signalFigure
  projects = data.projects
  archiveProjects = data.archiveProjects ?? []
  moreWork = data.moreWork
  education = data.education
  experiences = data.experiences
  skillGroups = data.skillGroups
  chapters = data.chapters
  now = data.now

  return data
}
