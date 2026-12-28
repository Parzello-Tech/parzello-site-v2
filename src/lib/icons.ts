import type { IconType } from 'react-icons';

import {
  HiArrowRight,
  HiArrowTopRightOnSquare,
  HiArrowUpRight,
  HiCalendarDays,
  HiEnvelope,
  HiOutlineDocument,
  HiOutlineGlobeAsiaAustralia,
  HiOutlineLink,
  HiOutlineRocketLaunch,
  HiOutlineShieldCheck,
} from 'react-icons/hi2';

import {
  PiAppWindowDuotone,
  PiBookBookmarkDuotone,
  PiDeviceMobileDuotone,
  PiFlowArrowDuotone,
  PiGlobeDuotone,
  PiGridFourDuotone,
  PiHouseDuotone,
  PiImageDuotone,
  PiPaletteDuotone,
  PiUserCircleDuotone,
} from 'react-icons/pi';

import {
  SiAstro,
  SiBlender,
  SiCss3,
  SiDart,
  SiFigma,
  SiFirebase,
  SiHtml5,
  SiJavascript,
  SiN8N,
  SiNextdotjs,
  SiPhp,
  SiPython,
  SiReact,
  SiSqlite,
  SiSupabase,
  SiTypescript,
} from 'react-icons/si';

import {
  FaDiscord,
  FaFlutter,
  FaGithub,
  FaGooglePlay,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
} from 'react-icons/fa6';

export const iconLibrary: Record<string, IconType> = {
  // Heroicons v2
  arrowUpRight: HiArrowUpRight,
  arrowRight: HiArrowRight,
  arrowUpRightFromSquare: HiArrowTopRightOnSquare,
  email: HiEnvelope,
  globe: HiOutlineGlobeAsiaAustralia,
  openLink: HiOutlineLink,
  calendar: HiCalendarDays,
  document: HiOutlineDocument,
  rocket: HiOutlineRocketLaunch,
  shield: HiOutlineShieldCheck,

  // Phosphor Duotone
  home: PiHouseDuotone,
  person: PiUserCircleDuotone,
  grid: PiGridFourDuotone,
  apps: PiAppWindowDuotone,
  book: PiBookBookmarkDuotone,
  gallery: PiImageDuotone,
  mobile: PiDeviceMobileDuotone,
  web: PiGlobeDuotone,
  auto: PiFlowArrowDuotone,
  design: PiPaletteDuotone,

  // Social / Brands (Font Awesome 6)
  googleplay: FaGooglePlay,
  discord: FaDiscord,
  github: FaGithub,
  linkedin: FaLinkedin,
  whatsapp: FaWhatsapp,
  instagram: FaInstagram,
  flutter: FaFlutter,

  // Tech Brands (Simple Icons)
  dart: SiDart,
  javascript: SiJavascript,
  typescript: SiTypescript,
  nextjs: SiNextdotjs,
  astro: SiAstro,
  react: SiReact,
  supabase: SiSupabase,
  firebase: SiFirebase,
  sqlite: SiSqlite,
  n8n: SiN8N,
  figma: SiFigma,
  blender: SiBlender,
  canva: PiPaletteDuotone,
  php: SiPhp,
  python: SiPython,
  css: SiCss3,
  html: SiHtml5,
};

export type IconLibrary = typeof iconLibrary;
export type IconName = keyof IconLibrary;
