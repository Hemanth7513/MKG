export interface CollectionItem {
  id: string;
  num: string;
  img: string;
  titleKey: string;
  tagKey: string;
  descKey: string;
  moqKey: string;
  fabricKey?: string;
  coloursKey?: string;
  detailKeys: readonly string[];
  featured: boolean;
}

/**
 * Verified wholesale categories maintained by Mohan Krishna Garments.
 * Fields without verified data (e.g., exact GSM, specific prices, or unconfirmed sizes)
 * are intentionally omitted rather than fabricated.
 */
export const COLLECTIONS: readonly CollectionItem[] = [
  {
    id: "3piece",
    num: "01",
    img: "/images/three-piece.jpg",
    titleKey: "cat_3piece",
    tagKey: "tag_bestseller",
    descKey: "cat_3piece_desc",
    moqKey: "cat_3piece_moq",
    fabricKey: "cat_3piece_fabric",
    detailKeys: ["cat_3piece_d1", "cat_3piece_d2", "cat_3piece_d3"],
    featured: true,
  },
  {
    id: "lehangas",
    num: "02",
    img: "/images/lehanga.png",
    titleKey: "cat_lehangas",
    tagKey: "tag_bridal",
    descKey: "cat_lehangas_desc",
    moqKey: "cat_lehangas_moq",
    fabricKey: "cat_lehangas_fabric",
    detailKeys: ["cat_lehangas_d1", "cat_lehangas_d2", "cat_lehangas_d3"],
    featured: true,
  },
  {
    id: "nightwear",
    num: "03",
    img: "/images/nightwear.png",
    titleKey: "cat_nightwear",
    tagKey: "tag_comfort",
    descKey: "cat_nightwear_desc",
    moqKey: "cat_nightwear_moq",
    fabricKey: "cat_nightwear_fabric",
    detailKeys: ["cat_nightwear_d1", "cat_nightwear_d2", "cat_nightwear_d3"],
    featured: true,
  },
  {
    id: "leggings",
    num: "04",
    img: "/images/leggings-v2.png",
    titleKey: "cat_leggings",
    tagKey: "tag_shades",
    descKey: "cat_leggings_desc",
    moqKey: "cat_leggings_moq",
    fabricKey: "cat_leggings_fabric",
    coloursKey: "cat_leggings_colours",
    detailKeys: ["cat_leggings_d1", "cat_leggings_d2", "cat_leggings_d3"],
    featured: true,
  },
  {
    id: "fancy",
    num: "05",
    img: "/images/fancy.png",
    titleKey: "cat_fancy",
    tagKey: "tag_fusion",
    descKey: "cat_fancy_desc",
    moqKey: "cat_fancy_moq",
    detailKeys: ["cat_fancy_d1", "cat_fancy_d2", "cat_fancy_d3"],
    featured: true,
  },
  {
    id: "coord",
    num: "06",
    img: "/images/coord-set.png",
    titleKey: "cat_coord",
    tagKey: "tag_new_arrival",
    descKey: "cat_coord_desc",
    moqKey: "cat_coord_moq",
    detailKeys: ["cat_coord_d1", "cat_coord_d2", "cat_coord_d3"],
    featured: true,
  },
] as const;

export function getCollectionById(id: string | null | undefined): CollectionItem | undefined {
  if (!id) return undefined;
  return COLLECTIONS.find((c) => c.id === id);
}

export function getCollectionIndex(id: string | null | undefined): number {
  if (!id) return 0;
  const idx = COLLECTIONS.findIndex((c) => c.id === id);
  return idx >= 0 ? idx : 0;
}
