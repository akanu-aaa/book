export interface MenuItem {
  id?: string;
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  href: string;
  actionLabel: string;
  newTab?: boolean;
}

export interface HeaderPill {
  label: string;
  href?: string;
  newTab?: boolean;
}

export interface SousakuMenuConfig {
  eyebrow: string;
  siteTitle: string;
  subtitle: string;
  footerText: string;
  pills: HeaderPill[];
  items: MenuItem[];
}

export interface RippleTrigger {
  id: number;
  x?: number;
  y?: number;
  summonGoddess?: boolean;
}

declare global {
  interface Window {
    SOUSAKU_MENU_CONFIG?: Partial<SousakuMenuConfig>;
  }
}
