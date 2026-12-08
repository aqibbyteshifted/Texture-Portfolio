/**
 * Licence-free stand-in photos used until there are Zain & Co photos of each finish. They are NOT our work, so the site
 * labels them "Illustrative image". To replace one, add your own photo under a different file name, point the
 * texture's `image` at it in textures.ts and delete the entry here: the label and credit disappear by themselves.
 *
 * CC BY photos must keep their credit for as long as they are used. All were resized and compressed.
 */
export interface StockPhoto {
  finish: string;
  title: string;
  creator?: string;
  /** Missing licence and source = permission NOT confirmed. Replace those photos with our own before launch. */
  licence?: "CC0 1.0" | "CC BY 2.0";
  source?: string;
}

export const stockPhotos: Record<string, StockPhoto> = {
  "/images/ref-epoxy-1.jpg": { finish: "Epoxy Flooring", title: "Supplied reference photo" },
  "/images/ref-epoxy-2.jpg": { finish: "Epoxy Flooring", title: "Supplied reference photo" },
  "/images/ref-nova-1.jpg": { finish: "Nova Paint", title: "Supplied reference photo" },
  "/images/ref-nova-2.jpg": { finish: "Nova Paint", title: "Supplied reference photo" },
  "/images/ref-nova-3.jpg": { finish: "Nova Paint", title: "Supplied reference photo" },
  "/images/ref-limewash-1.jpg": { finish: "Limewash", title: "Supplied reference photo" },
  "/images/ref-limewash-2.jpg": { finish: "Limewash", title: "Supplied reference photo" },
  "/images/ref-limewash-3.jpg": { finish: "Limewash", title: "Supplied reference photo" },
  "/images/ref-limewash-4.jpg": { finish: "Limewash", title: "Supplied reference photo" },
  "/images/ref-terrazzo-1.jpg": { finish: "Wash Terrazzo", title: "Supplied reference photo" },
  "/images/ref-terrazzo-2.jpg": { finish: "Wash Terrazzo", title: "Supplied reference photo" },
  "/images/ref-terrazzo-3.jpg": { finish: "Wash Terrazzo", title: "Supplied reference photo" },
  "/images/ref-nugdi-1.jpg": { finish: "Nugdi Texture", title: "Supplied reference photo" },
  "/images/ref-nugdi-2.jpg": { finish: "Nugdi Texture", title: "Supplied reference photo" },
  "/images/stock-graffiato.jpg": { finish: "Mediterranean Graffiato", title: "Concrete wall texture background, abstract", creator: "Ake", licence: "CC0 1.0", source: "https://www.rawpixel.com/image/6129200/concrete-wall-texture-background-abstract-design" },
  "/images/stock-sand.jpg": { finish: "Sand Texture", title: "Concrete wall texture background, beige", creator: "Ake", licence: "CC0 1.0", source: "https://www.rawpixel.com/image/6168261/concrete-wall-texture-background-beige-design" },
  "/images/stock-fair-face.jpg": { finish: "Fair Face", title: "Cast Concrete Texture", creator: "Andrei Pripasu", licence: "CC0 1.0", source: "https://www.flickr.com/photos/98478716@N08/20980043116" },
};

export const licenceUrls: Record<NonNullable<StockPhoto["licence"]>, string> = {
  "CC0 1.0": "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
};
