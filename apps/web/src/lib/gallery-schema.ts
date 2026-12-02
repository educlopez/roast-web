export const GALLERY_URL = "https://roast.educalvolopez.com/gallery";
// Vercel promoted the server-rendered gallery (PR #4, edb3aac) at this time.
// Update only when a substantive change to the gallery is published.
export const GALLERY_LAST_MODIFIED = "2026-12-02T11:54:02Z";
const GALLERY_LIST_ID = `${GALLERY_URL}#roast-list`;

export function galleryPageSchema(hasInitialList: boolean) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    dateModified: GALLERY_LAST_MODIFIED,
    inLanguage: "es",
    name: "Galería de Roasts",
    url: GALLERY_URL,
    ...(hasInitialList ? { mainEntity: { "@id": GALLERY_LIST_ID } } : {}),
  };
}

export function galleryCardId(id: number) {
  return `roast-${id}`;
}

export function galleryItemList(
  designs: ReadonlyArray<{ id: number; title: string }>
) {
  if (designs.length === 0) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@id": GALLERY_LIST_ID,
    "@type": "ItemList",
    name: "Galería de Roasts",
    url: GALLERY_URL,
    numberOfItems: designs.length,
    itemListElement: designs.map(({ id, title }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: title,
      url: `${GALLERY_URL}#${galleryCardId(id)}`,
    })),
  };
}
