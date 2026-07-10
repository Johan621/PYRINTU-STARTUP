export interface SiteConfig {
  readonly name: string;
  readonly description: string;
  readonly url: string;
  readonly locale: string;
}

export const site = {
  name: "Pyrintu",
  description:
    "AI Product Engineering Studio that partners with ambitious companies to design, engineer, and launch production-ready digital products.",
  url: "https://www.pyrintu.software",
  locale: "en",
} satisfies SiteConfig;
