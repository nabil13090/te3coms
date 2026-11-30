export type ProjectStatus = 'live' | 'beta' | 'new'

export interface ProjectTechStack {
  frontend: string[]
  backend: string[]
  cms?: string[]
  tools: string[]
}

export interface ProjectResult {
  value: string
  label: string
}

export type ProjectCategory =
  | 'Sport & Athlètes'
  | 'Bâtiment & Énergie'
  | 'Corporate & Conseil'
  | 'Industrie & Marques'

export interface MarketplaceProject {
  id: number
  slug: string
  name: string
  category: ProjectCategory
  projectType: string
  status: ProjectStatus
  featured?: boolean
  highlightMetric?: string
  shortDesc: string
  fullDesc: string
  context: string
  challenge: string
  solution: string
  deliveryTime: string
  pages: string[]
  features: string[]
  stack: string[]
  techStack: ProjectTechStack
  results: ProjectResult[]
  demoUrl: string
  isExternalLive?: boolean
  accentColor: string
  screenshot?: string
  mockupImage?: string
}

