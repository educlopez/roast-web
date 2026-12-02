const GALLERY_URL = "https://roast.educalvolopez.com/gallery";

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
