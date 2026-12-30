export type ProjectStatus = '进行中' | '已完成' | '规划中' | '实验中';

export type ProjectLink = {
  label: string;
  url: string;
};

export type Project = {
  id: string;
  name: string;
  tagline: string;
  status: ProjectStatus;
  period: string;
  summary: string;
  tags: string[];
  focus: string[];
  background: string;
  goals: string[];
  architecture: string[];
  workflow?: string[];
  modules: { title: string; details: string[] }[];
  implemented: string[];
  planned: string[];
  challenges: string[];
  nextSteps: string[];
  notes?: string[];
  links?: ProjectLink[];
};

export type ResearchItem = {
  id: string;
  title: string;
  area: string;
  status: '进行中' | '计划中' | '已归档';
  updated: string;
  summary: string;
  background: string;
  problem: string;
  approach: string[];
  experiments: string[];
  results: string[];
  conclusion: string;
  references: { label: string; url: string }[];
};

export type Contribution = {
  id: string;
  repo: string;
  repoUrl: string;
  prUrl: string;
  prLabel: string;
  issueLabel?: string;
  status: string;
  period: string;
  mergedDate?: string;
  stats: string[];
  summary: string;
  background: string;
  responsibilities: string[];
  collaboration: string[];
  outcome: string[];
  tags: string[];
};

export type DevLog = {
  id: string;
  date: string;
  title: string;
  project: string;
  tags: string[];
  summary: string;
  details: string[];
  next?: string[];
};
