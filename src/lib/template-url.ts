/**
 * Returns the SEO-canonical slug for a template card, ensuring it contains
 * the "invitation-card-maker" keyword without duplicating it.
 */
export function getTemplateSeoSlug(slug: string): string {
  return slug.endsWith("-invitation-card-maker")
    ? slug
    : `${slug}-invitation-card-maker`;
}

/**
 * Returns the canonical path for a template card detail page.
 */
export function getTemplateSeoPath(category: string, slug: string): string {
  return `/templates/${category}/${getTemplateSeoSlug(slug)}`;
}
