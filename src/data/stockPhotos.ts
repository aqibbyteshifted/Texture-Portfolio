/**
 * Licence-free stand-in photos for finishes that have no Zain & Co photo yet. They are NOT our work, so the site
 * labels them "Illustrative image". To replace one, add your own photo under a different file name, point the
 * texture's `image` at it in textures.ts and delete the entry here: the label and credit disappear by themselves.
 *
 * CC BY photos must keep their credit for as long as they are used. All were resized and compressed.
 */
export interface StockPhoto {
  finish: string;
  title: string;
  creator?: string;
  licence: "CC0 1.0" | "CC BY 2.0";
  source: string;
}

export const stockPhotos: Record<string, StockPhoto> = {
  "/images/stock-wash-terrazzo.jpg": { finish: "Wash Terrazzo", title: "Terrazzo-ish", creator: "Stewart", licence: "CC BY 2.0", source: "https://www.flickr.com/photos/12037949632@N01/69979269" },
  "/images/stock-nugdi.jpg": { finish: "Nugdi Texture", title: "mustard-colored stucco wall", creator: "lisafree54", licence: "CC0 1.0", source: "https://www.flickr.com/photos/136594255@N06/28722496325" },
  "/images/stock-nova-paint.jpg": { finish: "Nova Paint", title: "Venetian Plaster", creator: "andy_weit", licence: "CC BY 2.0", source: "https://www.flickr.com/photos/67807638@N00/108393169" },
  "/images/stock-limewash.jpg": { finish: "Limewash", title: "Dark wall painting texture", licence: "CC0 1.0", source: "https://www.rawpixel.com/image/6031204/photo-image-texture-public-domain-grunge" },
  "/images/stock-color-crete.jpg": { finish: "Color Crete", title: "Gray color cement wall texture", licence: "CC0 1.0", source: "https://www.rawpixel.com/image/5906408/photo-image-texture-public-domain-wall" },
  "/images/stock-fair-face.jpg": { finish: "Fair Face", title: "Cast Concrete Texture", creator: "Andrei Pripasu", licence: "CC0 1.0", source: "https://www.flickr.com/photos/98478716@N08/20980043116" },
  "/images/stock-epoxy.jpg": { finish: "Epoxy Flooring", title: "Basement Epoxy Flooring Example", creator: "Nolan V.", licence: "CC0 1.0", source: "https://www.flickr.com/photos/185920911@N05/49198792488" },
};

export const licenceUrls: Record<StockPhoto["licence"], string> = {
  "CC0 1.0": "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
};
