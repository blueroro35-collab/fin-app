import {
  siApplemusic,
  siAppletv,
  siAudible,
  siClaude,
  siCoursera,
  siDeezer,
  siDiscord,
  siDropbox,
  siEvernote,
  siExpressvpn,
  siFigma,
  siGithubcopilot,
  siGoogle,
  siGoogledrive,
  siGooglegemini,
  siGrammarly,
  siIcloud,
  siNaver,
  siNetflix,
  siNordvpn,
  siNotion,
  siParamountplus,
  siPerplexity,
  siSpotify,
  siSurfshark,
  siTidal,
  siTodoist,
  siTwitch,
  siUdemy,
  siYoutube,
  siYoutubemusic,
} from 'simple-icons';

export interface SimpleIcon {
  title: string;
  slug: string;
  hex: string;
  path: string;
}

/**
 * Explicit registry of the ONLY simple-icons used by the catalog / demo data.
 * Importing by name (instead of the whole namespace) lets the bundler
 * tree-shake the other ~3000 icons out of the production build.
 */
export const ICON_REGISTRY: Record<string, SimpleIcon> = {
  applemusic: siApplemusic,
  appletv: siAppletv,
  audible: siAudible,
  claude: siClaude,
  coursera: siCoursera,
  deezer: siDeezer,
  discord: siDiscord,
  dropbox: siDropbox,
  evernote: siEvernote,
  expressvpn: siExpressvpn,
  figma: siFigma,
  githubcopilot: siGithubcopilot,
  google: siGoogle,
  googledrive: siGoogledrive,
  googlegemini: siGooglegemini,
  grammarly: siGrammarly,
  icloud: siIcloud,
  naver: siNaver,
  netflix: siNetflix,
  nordvpn: siNordvpn,
  notion: siNotion,
  paramountplus: siParamountplus,
  perplexity: siPerplexity,
  spotify: siSpotify,
  surfshark: siSurfshark,
  tidal: siTidal,
  todoist: siTodoist,
  twitch: siTwitch,
  udemy: siUdemy,
  youtube: siYoutube,
  youtubemusic: siYoutubemusic,
};

export function getBrandIcon(slug?: string): SimpleIcon | undefined {
  if (!slug) return undefined;
  return ICON_REGISTRY[slug];
}
