export type Locale = 'en' | 'vi';

export type ProjectCategory = 'all' | 'backend' | 'frontend';

export type ProjectSortMode = 'featured' | 'az' | 'stack';

export type NavSectionId = 'top' | 'projects' | 'stack' | 'connect-sidebar';

export interface LocalizedText {
  en: string;
  vi: string;
}

export interface ProjectItem {
  id: 'apistudio' | 'jwtauth' | 'downloader' | 'qrstudio' | 'confession';
  repoName: string;
  category: Exclude<ProjectCategory, 'all'>;
  featured?: boolean;
  hasLiveDemo?: boolean;
  title: string;
  modalCategory: LocalizedText;
  shortDesc: LocalizedText;
  modalDesc: LocalizedText;
  slashLeft: string;
  slashRight: string;
  slashAria: string;
  highlights: {
    en: string[];
    vi: string[];
  };
  flow: {
    en: string[];
    vi: string[];
  };
  tags: string[];
  leagueCode: string;
  footerStage: LocalizedText;
  footerRightBadge?: string;
  repoUrl: string;
  demoUrl?: string;
  searchTokens: string[];
}

export interface TrackStage {
  filter: ProjectCategory;
  eyebrow: LocalizedText;
  title: LocalizedText;
  sub: LocalizedText;
  isLiveClock?: boolean;
}

export interface StackSkillChip {
  label: string;
  filterKey?: string;
}

export interface StackDomain {
  id: 'api' | 'spa' | 'sql';
  code: string;
  title: LocalizedText;
  chips: StackSkillChip[];
}

export interface StackRankItem {
  rank: number;
  name: string;
  tag: LocalizedText;
  domain: StackDomain['id'];
}

export interface ConnectItem {
  id: string;
  thumb: string;
  label: LocalizedText;
  handle: LocalizedText;
  actionTag: LocalizedText;
  href?: string;
  copyEmail?: string;
}

export interface GitHubRepoTelemetry {
  publicReposCount: number;
  starsByRepo: Record<string, number>;
  updatedByRepo: Record<string, string>;
  languageByRepo: Record<string, string>;
  syncedAt: string | null;
  source: 'static' | 'live';
}
