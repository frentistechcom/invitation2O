import { CardTemplate } from "@/types/editor";

export type TemplateLanguage = "english" | "marathi" | "hindi" | "all";

export function isMarathiTemplate(t: CardTemplate): boolean {
  const idLower = t.id.toLowerCase();
  const slugLower = t.slug.toLowerCase();
  const titleLower = t.title.toLowerCase();
  const tagsLower = t.tags.map((tag) => tag.toLowerCase());

  return (
    idLower.includes("marathi") ||
    slugLower.includes("marathi") ||
    titleLower.includes("(marathi)") ||
    tagsLower.includes("marathi") ||
    tagsLower.includes("marathi birthday") ||
    t.tags.includes("मराठी")
  );
}

export function isHindiTemplate(t: CardTemplate): boolean {
  const idLower = t.id.toLowerCase();
  const slugLower = t.slug.toLowerCase();
  const titleLower = t.title.toLowerCase();
  const tagsLower = t.tags.map((tag) => tag.toLowerCase());

  return (
    idLower.includes("hindi") ||
    slugLower.includes("hindi") ||
    titleLower.includes("(hindi)") ||
    tagsLower.includes("hindi") ||
    tagsLower.includes("hindi birthday") ||
    t.tags.includes("हिन्दी")
  );
}

export function isEnglishTemplate(t: CardTemplate): boolean {
  return !isMarathiTemplate(t) && !isHindiTemplate(t);
}

export function filterTemplatesByLanguage(
  templates: CardTemplate[],
  lang: TemplateLanguage
): CardTemplate[] {
  if (lang === "english") return templates.filter(isEnglishTemplate);
  if (lang === "marathi") return templates.filter(isMarathiTemplate);
  if (lang === "hindi") return templates.filter(isHindiTemplate);
  return templates;
}
