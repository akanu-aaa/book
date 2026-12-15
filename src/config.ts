import type { SousakuMenuConfig } from "./types";

export const DEFAULT_CONFIG: SousakuMenuConfig = {
  eyebrow: "Where Every Page Sparks a New Star.",
  siteTitle: "Books Universe",
  subtitle: "一冊の本は、まだ見ぬ新しい世界\nあなたの心を動かす次の一冊に出会う場所",
  footerText: "© 2026 Books Universe — SILVER CRESCENT Creative Navigation",
  pills: [
    { label: "ジャンル・カテゴリー", href: "#" },
    { label: "テーマ・気分で選ぶ", href: "#" },
    { label: "読了時間・ボリューム別", href: "#" },
    { label: "ランキング / 殿堂入り", href: "#" },
  ],
  items: [
    {
      title: "新着・注目の本",
      description: "準備中",
      href: "#",
      actionLabel: "GO　→",
      newTab: false,
    },
    {
      title: "本の虫に聞いてみる",
      description: "",
      image: "./sousaku-js/hon-no-mushi.png",
      imageAlt: "本の虫",
      href: "#",
      actionLabel: "GO　→",
      newTab: false,
    },
    {
      title: "小説・物語",
      description: "準備中",
      href: "#",
      actionLabel: "GO　→",
      newTab: false,
    },
    {
      title: "脚本・シナリオ",
      description: "準備中",
      href: "#",
      actionLabel: "GO　→",
      newTab: false,
    },
    {
      title: "詩・エッセイ",
      description: "準備中",
      href: "#",
      actionLabel: "GO　→",
      newTab: false,
    },
    {
      title: "暮らし・趣味",
      description: "準備中",
      href: "#",
      actionLabel: "GO　→",
      newTab: false,
    },
    {
      title: "ミステリー",
      description: "準備中",
      href: "#",
      actionLabel: "GO　→",
      newTab: false,
    },
    {
      title: "ビジネス",
      description: "準備中",
      href: "#",
      actionLabel: "GO　→",
      newTab: false,
    },
  ],
};

export function loadMenuConfig(): SousakuMenuConfig {
  const external = typeof window !== "undefined" ? window.SOUSAKU_MENU_CONFIG : undefined;
  if (!external) {
    return DEFAULT_CONFIG;
  }

  return {
    eyebrow: external.eyebrow ?? DEFAULT_CONFIG.eyebrow,
    siteTitle: external.siteTitle ?? DEFAULT_CONFIG.siteTitle,
    subtitle: external.subtitle ?? DEFAULT_CONFIG.subtitle,
    footerText: external.footerText ?? DEFAULT_CONFIG.footerText,
    pills:
      Array.isArray(external.pills) && external.pills.length > 0
        ? external.pills
        : DEFAULT_CONFIG.pills,
    items:
      Array.isArray(external.items) && external.items.length > 0
        ? external.items
        : DEFAULT_CONFIG.items,
  };
}

export function isPlaceholderHref(href?: string): boolean {
  const trimmed = (href ?? "").trim();
  return trimmed === "" || trimmed === "#";
}
