import type { Project } from "@/types";

/**
 * "Our Work": only real Zain & Co photos. The home page shows the first six, in this order.
 *
 * To add a project, put the photo in /public/images/work and add an entry. `location`, `sector`, `completed` and
 * `areaSqft` are optional: fill them only when you know them. Set `sector` to match `sectors` in data/areas.ts and
 * the project also appears on that area page. Do not use stock, downloaded or generated pictures here.
 */
export const allProjects: Project[] = [
  {
    id: "travertine-classic-villa",
    slug: "travertine-classic-villa-elevation",
    title: "Classic Villa in Travertine Texture",
    type: "Residential Elevation",
    scope: "Front Elevation & Boundary",
    description: "A cream travertine-look finish across the front elevation, porch and boundary wall, framed with darker mouldings.",
    textures: ["Travertine"],
    image: "/images/work/travertine-house-1.jpg",
  },
  {
    id: "rockwall-grey-house",
    slug: "grey-rockwall-modern-house",
    title: "Modern House in Grey Rockwall",
    type: "Residential Elevation",
    scope: "Front & Side Elevation",
    description: "Two shades of grey Rockwall Texture with groove lines on a corner-facing modern home.",
    textures: ["Rockwall"],
    image: "/images/work/rockwall-house-grey.jpg",
  },
  {
    id: "rockwall-arched-boundary",
    slug: "arched-boundary-wall-rockwall",
    title: "Arched Boundary Wall",
    type: "Boundary Wall",
    scope: "Boundary Wall & Gate Pillars",
    description: "Grey Rockwall Texture with raised arches and dark framing along a street-facing boundary wall.",
    textures: ["Rockwall"],
    image: "/images/work/rockwall-boundary-1.jpg",
    gallery: ["/images/work/rockwall-boundary-2.jpg"],
  },
  {
    id: "color-crete-corner",
    slug: "color-crete-block-elevation",
    title: "Block-Pattern Elevation in Color Crete",
    type: "Residential Elevation",
    scope: "Multi-Storey Elevation",
    description: "A warm yellow Color Crete finish with block lines and decorative bands, photographed while work was under way.",
    textures: ["Color Crete"],
    image: "/images/work/colorcrete-building-1.jpg",
    badge: "Work in Progress",
  },
  {
    id: "travertine-corner",
    slug: "travertine-window-facade",
    title: "Travertine Facade with Window Mouldings",
    type: "Residential Elevation",
    scope: "Facade & Mouldings",
    description: "A soft beige travertine-look surface with matching mouldings around the windows and cornice.",
    textures: ["Travertine"],
    image: "/images/work/travertine-house-2.jpg",
  },
  {
    id: "rockwall-framed-front",
    slug: "framed-grey-front-elevation",
    title: "Framed Grey Front Elevation",
    type: "Residential Elevation",
    scope: "Front Elevation",
    description: "Light grey walls with a darker Rockwall frame that gives the front elevation depth.",
    textures: ["Rockwall"],
    image: "/images/work/rockwall-house-front.jpg",
  },
  {
    id: "travertine-boundary",
    slug: "travertine-boundary-and-elevation",
    title: "Travertine Boundary & Elevation",
    type: "Residential Elevation",
    scope: "Boundary Wall & Elevation",
    description: "Long horizontal travertine blocks on the boundary wall, continued up the house with accent panels.",
    textures: ["Travertine"],
    image: "/images/work/travertine-house-3.jpg",
  },
  {
    id: "rockwall-curved",
    slug: "curved-front-dark-rockwall",
    title: "Curved Front in Dark Shade",
    type: "Residential Elevation",
    scope: "Front Elevation",
    description: "A deep charcoal and grey scheme following the curved balcony line of the house.",
    textures: ["Rockwall"],
    image: "/images/work/rockwall-house-dark.jpg",
  },
  {
    id: "color-crete-tower",
    slug: "color-crete-multi-storey-building",
    title: "Multi-Storey Building in Color Crete",
    type: "Building Elevation",
    scope: "Full Front Elevation",
    description: "Color Crete finish on the balconies and front of a multi-storey building, photographed during application.",
    textures: ["Color Crete"],
    image: "/images/work/colorcrete-building-2.jpg",
    badge: "Work in Progress",
  },
  {
    id: "microcement-floor",
    slug: "seamless-microcement-floor",
    title: "Seamless Microcement Floor",
    type: "Interior Floor",
    scope: "Floor Finish",
    description: "A joint-free grey microcement floor with soft tonal movement.",
    textures: ["Microcement"],
    image: "/images/work/microcement-floor.jpg",
  },
];

export const homeProjects: Project[] = allProjects.slice(0, 6);

export const getProject = (slug: string) => allProjects.find((p) => p.slug === slug);
