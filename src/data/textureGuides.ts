export interface TextureGuide {
  overview: string[];
  madeOf: string[];
  /** [title, explanation], in site order */
  steps: [string, string][];
  limits: string[];
  care: string[];
  faqs: { q: string; a: string }[];
}

/**
 * Long-form content for each /textures/[slug] page, keyed by slug. Written for Zain & Co from general trade practice,
 * not copied from any supplier or competitor. Check each entry against the materials and method your crews use.
 * Do not paste text from other websites here.
 */
export const textureGuides: Record<string, TextureGuide> = {
  "rockwall-aggregates": {
    overview: [
      "Rockwall Texture is a thick, grainy exterior finish. Small crushed stones are mixed into a binder and spread over plaster, so the wall reads as solid stone without the weight or cost of stone cladding.",
      "It is a practical choice for boundary walls, gate pillars, porches and parts of a front elevation: places that take sun, rain, road dust and the occasional knock. The rough surface also disguises small unevenness that smooth paint would show.",
    ],
    madeOf: [
      "Graded crushed stone or marble chips, which give the colour and grain",
      "A weather-resistant polymer binder that holds the chips to the wall",
      "A primer under the coat and, where needed, a clear water-repellent sealer on top",
    ],
    steps: [
      ["Check the wall", "We look for hollow plaster, cracks, salt marks and damp before quoting."],
      ["Repair & prepare", "Loose material is removed, cracks are filled and the surface is cleaned and left to dry."],
      ["Prime", "A primer evens out suction and helps the stone coat bond."],
      ["Trowel the stone coat", "The mix is spread by hand and floated to an even depth, one full panel at a time."],
      ["Cure & seal", "The coat is left to dry, protected from rain, then sealed if the exposure calls for it."],
    ],
    limits: [
      "It is rough to touch, so it is not ideal in narrow passages where people brush against the wall.",
      "It does not cure seepage or rising damp. The source of water has to be fixed first.",
      "A patch repair made years later may differ slightly in shade from the older wall.",
    ],
    care: [
      "Rinse dust off with a hose once or twice a year.",
      "Avoid wire brushes and strong acid cleaners, which can loosen chips or mark the stone.",
      "Repair leaking parapets and pipes early so water does not get behind the coat.",
    ],
    faqs: [
      { q: "Is Rockwall Texture suitable for a boundary wall?", a: "Yes. Boundary walls are its most common use. Check that the wall has a proper coping on top and is not taking water from the ground or a garden bed." },
      { q: "Can it go over old paint?", a: "Only if the paint is firmly bonded. Flaking or chalky paint must be scraped off and the surface primed, otherwise the new coat can come away with it." },
      { q: "Does it need repainting?", a: "No repainting cycle is required because the colour is in the stone. Occasional washing keeps it looking fresh." },
    ],
  },
  "stucco-antico": {
    overview: [
      "Stucco Texture is a thin coating with a very fine grain and a matte surface. It sits between paint and the heavier stone textures: more body and character than paint, calmer than a rough stone finish.",
      "It comes in many shades, so walls, bands and frames can be combined in two or three colours. We apply sample panels side by side to help you choose.",
    ],
    madeOf: [
      "A polymer or cement-based binder with very fine mineral grain",
      "Colour pigment mixed to the chosen shade",
      "Primer underneath and, outdoors, a protective sealer",
    ],
    steps: [
      ["Check the wall", "Cracks, hollow plaster and damp are noted and repaired."],
      ["Prime", "A primer evens out suction and improves bond."],
      ["Mark the panels", "Tape is set wherever two shades or groove lines meet."],
      ["Apply the coat", "The texture is applied evenly and worked to a uniform grain."],
      ["Finish", "Tape is removed, edges are checked and sealer is added where needed."],
    ],
    limits: [
      "A thin coat does not straighten a wavy wall.",
      "Dark shades show dust and fade more visibly in strong sun.",
      "A shade looks different in daylight and under indoor lights, so approve it on site.",
    ],
    care: [
      "Dust with a soft brush.",
      "Rinse outdoor walls with low water pressure.",
      "Fix leaks early so water does not stain the colour.",
    ],
    faqs: [
      { q: "How is Stucco Texture different from Rockwall Texture?", a: "Stucco has a much finer, flatter grain. Rockwall has larger stone grain and a rougher, heavier look." },
      { q: "Can I mix two colours?", a: "Yes. Panels and bands in different shades are taped off and applied separately." },
      { q: "Can I see the shade first?", a: "Yes. We show sample panels so you can compare shades in your own light before work starts." },
    ],
  },
  "italian-travertine": {
    overview: [
      "Travertine is a natural stone known for its warm tones, horizontal bands and small pits. Travertine Texture recreates that look with a mineral plaster worked by hand, without fixing heavy slabs to the wall.",
      "It suits front elevations, entrance walls, staircases and feature walls. The surface is usually divided into block lines so it reads like laid stone.",
    ],
    madeOf: [
      "Lime or cement-based plaster with fine quartz and stone aggregate",
      "Mineral pigments in cream, beige, ivory or grey tones",
      "A water-repellent sealer, particularly outdoors",
    ],
    steps: [
      ["Prepare & prime", "The plaster is checked, repaired and primed."],
      ["Mark the blocks", "Groove lines are set out with tape to the block size you approve."],
      ["Apply the coat", "The travertine plaster is spread over the primed wall."],
      ["Open the veins", "While still soft, the surface is brushed or dragged and then pressed to form veins and pits."],
      ["Seal", "Tape is removed and, once dry, the surface is sealed."],
    ],
    limits: [
      "It is a travertine-look finish, not real stone slabs.",
      "The pits can hold dust on walls close to a busy road.",
      "Large walls should be completed in planned sections so the joins fall on groove lines.",
    ],
    care: [
      "Brush or wash off dust gently with low water pressure.",
      "Avoid acidic cleaners, which can mark lime and stone surfaces.",
      "Reseal exterior walls when water stops beading on the surface.",
    ],
    faqs: [
      { q: "Can Travertine Texture be used outside?", a: "Yes, with an exterior-grade system and sealer on a sound, dry wall." },
      { q: "How is it different from stone cladding?", a: "It is a thin plaster, so it adds very little weight and has no stone joints that need fixing anchors." },
      { q: "Can the block size change?", a: "Yes. Block size and groove width are agreed before work starts and shown on the sample." },
    ],
  },
  microcement: {
    overview: [
      "Microcement is a very thin, polymer-modified cement coating that gives a continuous surface with soft clouding and no grout lines.",
      "It can go over properly prepared plaster, concrete and in some cases existing tiles, which makes it useful for renovations. It is popular on feature walls, counters, stairs and bathrooms.",
    ],
    madeOf: [
      "Fine cement and mineral fillers modified with polymers",
      "Pigment for the chosen tone",
      "Primer, reinforcing mesh where needed, and a protective sealer",
    ],
    steps: [
      ["Assess the base", "The surface must be firm, dry and free of movement."],
      ["Prime & reinforce", "A bonding primer is applied, with mesh over joints or weak areas."],
      ["Base coats", "Thin base coats are trowelled on and sanded."],
      ["Finish coats", "Finer coats create the final texture and tonal movement."],
      ["Seal", "Several coats of sealer give water and stain resistance."],
    ],
    limits: [
      "It follows the movement of what is under it, so structural cracks will come through.",
      "Wet areas need waterproofing below the finish; microcement alone is not a waterproof membrane.",
      "Hand application means tone varies from one area to another. That is part of the look.",
    ],
    care: [
      "Clean with water and a mild, neutral detergent.",
      "Wipe up oil, tea and acidic spills quickly.",
      "Renew the sealer when the surface starts absorbing water.",
    ],
    faqs: [
      { q: "Can it be applied over tiles?", a: "Often yes, if the tiles are firmly fixed. Loose or hollow tiles must be removed first." },
      { q: "Will it crack?", a: "On a stable, well-prepared base the risk is low. It cannot hold together a wall or floor that is moving." },
      { q: "Is it slippery?", a: "The grip depends on the final texture and sealer. Tell us if it is for a wet floor so we can choose a suitable finish." },
    ],
  },
  "fair-face": {
    overview: [
      "Fair face describes concrete that is meant to be seen. Our Fair Face finish gives an ordinary plastered wall that clean, grey concrete character, optionally with panel lines and tie-hole marks.",
      "It suits modern elevations, feature walls, offices and showrooms. It pairs well with wood, black metal and glass.",
    ],
    madeOf: [
      "A cement-based fine coating with mineral fillers",
      "Grey tones, adjusted lighter or darker to the sample",
      "A clear sealer that keeps the natural matte look",
    ],
    steps: [
      ["Level the wall", "A straight, even plaster gives the crisp look this finish needs."],
      ["Set out panels", "Panel joints and holes are marked as per the agreed layout."],
      ["Apply thin coats", "The coating is trowelled in thin passes."],
      ["Refine the surface", "Tonal variation is worked in and the surface is sanded lightly."],
      ["Seal", "A clear protective coat is applied once dry."],
    ],
    limits: [
      "Shade and clouding are never perfectly uniform.",
      "It is a thin finish and does not hide bulges or hollow plaster.",
      "Unsealed or poorly drained surfaces can show water streaks outdoors.",
    ],
    care: [
      "Dust or rinse gently.",
      "Do not use acid or abrasive cleaners.",
      "Reseal exterior walls periodically.",
    ],
    faqs: [
      { q: "Is this real cast concrete?", a: "No. It is a surface finish that gives the exposed-concrete look on an existing plastered wall." },
      { q: "Can I have panel lines and holes?", a: "Yes. The layout is agreed on a drawing or marked on the wall before application." },
      { q: "Can it be used outdoors?", a: "Yes, on a sound wall with an exterior sealer and good drainage at the top of the wall." },
    ],
  },
  "color-crete": {
    overview: [
      "Color Crete is a coloured cement coating that keeps the honest, slightly mottled look of concrete while letting you pick the shade.",
      "Use it where plain grey feels too cold and paint feels too flat: boundary walls, elevation panels, lounges and corridors.",
    ],
    madeOf: [
      "Cement-based coating with fine mineral fillers",
      "Mineral colour pigments",
      "Primer and a protective sealer",
    ],
    steps: [
      ["Approve a sample", "The shade is checked on a sample board in daylight."],
      ["Prepare & prime", "The wall is repaired, cleaned and primed."],
      ["Trowel coats", "Thin coats are applied across complete sections."],
      ["Finish", "The surface is smoothed to the agreed texture."],
      ["Seal", "A sealer protects colour and makes cleaning easier."],
    ],
    limits: [
      "Cement colour dries with natural variation; it will not look like factory paint.",
      "Weather, wall absorption and batch can all affect the final shade.",
      "Salty or damp walls can push white deposits through the colour.",
    ],
    care: [
      "Wipe or rinse with clean water.",
      "Avoid acid-based cleaners.",
      "Refresh the sealer when the surface starts to darken quickly with water.",
    ],
    faqs: [
      { q: "Will the whole wall be exactly one shade?", a: "Expect gentle variation. That is normal for cement-based colour and gives the finish its character." },
      { q: "Is it for inside or outside?", a: "Both, with the sealer chosen to suit the location." },
      { q: "Can it match my paint colour?", a: "We can get close and show you a sample, but a cement surface will not match paint exactly." },
    ],
  },
  "wash-terrazzo": {
    overview: [
      "Wash Terrazzo, often called a washed stone-chip finish, is a layer of cement and small marble or stone chips. After it begins to set, the surface paste is washed away so the chips stand out.",
      "It has long been used on walls, columns, steps, planters and outdoor paths because it is solid, grippy and does not depend on paint.",
    ],
    madeOf: [
      "White or grey cement as the binder",
      "Marble or stone chips in the chosen size and colour blend",
      "Divider strips for panels, and a sealer where wanted",
    ],
    steps: [
      ["Approve the chip blend", "Chip size and colours are fixed on a sample."],
      ["Prepare the base", "The surface is roughened, cleaned and dampened for a good bond."],
      ["Lay the mix", "The chip mortar is spread and pressed level, panel by panel."],
      ["Wash at the right time", "As it stiffens, water and sponge or spray remove surface paste to expose the chips."],
      ["Cure & seal", "The work is kept damp to cure, cleaned of cement haze and sealed if required."],
    ],
    limits: [
      "Timing the wash is skilled work and depends on heat and humidity.",
      "It is thicker and heavier than other finishes, so levels at doors and steps need planning.",
      "The textured surface traps some dust and is harder to mop than polished terrazzo.",
    ],
    care: [
      "Wash with water and a soft or medium brush.",
      "Avoid acids on marble chips.",
      "Reseal areas that stain easily, such as steps and planters.",
    ],
    faqs: [
      { q: "How is wash terrazzo different from polished terrazzo?", a: "Wash terrazzo is washed to leave chips slightly raised. Polished terrazzo is ground flat and smooth." },
      { q: "Is it good for outdoor steps?", a: "Yes, the exposed chips give grip. The edge detail should be agreed before laying." },
      { q: "Can colours be customised?", a: "Yes, through the choice of chips and cement colour." },
    ],
  },
  "mediterranean-graffiato": {
    overview: [
      "Graffiato is a scratched texture: a coat containing round grains is floated so that the grains drag through it and leave grooves.",
      "The movement of the float decides the pattern, vertical, horizontal or circular. It is used on elevations, gate walls and boundary walls.",
    ],
    madeOf: ["Acrylic or cement-lime based texture coat", "Graded grains that cut the grooves", "Primer and colour, either mixed in or painted over"],
    steps: [
      ["Prepare", "Repair and clean the plaster."],
      ["Prime", "A tinted primer helps the grooves read evenly."],
      ["Apply", "The coat is spread to the depth of the grain."],
      ["Pattern", "A float is drawn through the wet coat in the chosen direction."],
      ["Protect", "A topcoat or sealer is added where required."],
    ],
    limits: ["Grooves collect dust on roadside walls.", "Joins show if one wall is done in separate sessions.", "Patch repairs are hard to blend."],
    care: ["Rinse with low-pressure water.", "Repaint or recoat if the colour dulls.", "Fix water leaks before they stain the grooves."],
    faqs: [{ q: "Can I choose the groove direction?", a: "Yes. Vertical, horizontal and circular patterns can be shown on a sample." }],
  },
  "nugdi-texture": {
    overview: [
      "Nugdi is a hand-worked grain texture familiar on Pakistani homes. The surface is built into a raised pattern that adds shadow and hides minor flaws in the plaster.",
      "It is used on feature areas, gates, boundary walls and elevation bands.",
    ],
    madeOf: ["Cement or polymer-based texture mix", "Small stone grains", "Primer and a weather-resistant colour or sealer"],
    steps: [
      ["Prepare", "Remove loose material and fill cracks."],
      ["Prime", "Prime for an even bond."],
      ["Apply the grain", "The mix is applied by hand to build the relief."],
      ["Even out", "The pattern is checked and balanced across the wall."],
      ["Colour & seal", "Colour or sealer is applied after drying."],
    ],
    limits: ["Rough to touch.", "Dust settles on the raised grain.", "The pattern depends on the applicator's hand, so approve a sample first."],
    care: ["Brush or hose off dust.", "Recoat colour when it fades.", "Repair damp at the source."],
    faqs: [{ q: "Is Nugdi only for outside?", a: "No. It can be used on indoor accent walls too, though most people choose it for exterior surfaces." }],
  },
  "nova-paint": {
    overview: [
      "Nova Paint is a decorative interior coating that gives a soft, suede-like surface with gentle changes of tone as light moves across it.",
      "It is a quick way to lift a bedroom, TV wall or small shop interior without a thick plaster finish.",
    ],
    madeOf: ["Water-based decorative paint with fine effect particles", "Matching base coat", "Wall putty and primer underneath"],
    steps: [
      ["Smooth the wall", "Putty and sanding give a clean base."],
      ["Prime", "A primer seals the surface."],
      ["Base coat", "The base colour is rolled on."],
      ["Effect coat", "The decorative coat is applied with brush or tool in varied strokes."],
      ["Dry", "The room is left ventilated until fully dry."],
    ],
    limits: ["Interior use only.", "Touch-ups can leave a visible patch.", "Damp walls will blister the paint."],
    care: ["Dust with a soft cloth.", "Wipe light marks gently.", "Repaint the full wall rather than a spot."],
    faqs: [{ q: "How long is a room out of use?", a: "Usually a short time, since coats dry quickly. We confirm the schedule after seeing the wall condition." }],
  },
  "graphy-texture": {
    overview: [
      "Graphy Texture is a hand-made wall finish in which lines, strokes and layers are worked into a coat of decorative compound. The result sits somewhere between paint and sculpture: flat enough to live with, textured enough to catch the light.",
      "Because the pattern is drawn on the wall by a craftsman, it is never repeated exactly. Many clients choose it for one feature wall instead of wallpaper or a wooden panel, where it adds interest without seams or edges that can lift.",
    ],
    madeOf: ["A decorative texture compound in a base colour", "Hand tools such as trowels, combs and brushes to draw the pattern", "Optional colour or metallic highlights", "Primer under the coat and a protective coat on top where needed"],
    steps: [
      ["Inspect the wall", "We check for cracks, damp and uneven areas before agreeing the design."],
      ["Prepare the surface", "The wall is cleaned, repaired and levelled so the pattern sits evenly."],
      ["Base coat", "Primer and the base colour or compound go on first."],
      ["Draw the pattern", "Lines and strokes are worked by hand to match the approved sample."],
      ["Protect and finish", "Colour highlights are added and a protective coat is applied where the room needs it."],
    ],
    limits: ["Graphy is planned for interior walls only.", "A hand-made pattern cannot be matched stroke for stroke if a section has to be redone later.", "It does not hide damp or structural cracks; those must be treated first."],
    care: ["Dust with a soft dry cloth.", "Wipe marks gently with a barely damp cloth.", "Avoid scrubbing pads and harsh cleaners."],
    faqs: [
      { q: "Can I choose the direction and look of the pattern?", a: "Yes. Direction, spacing, depth and colour are agreed on a sample board, and the wall follows the sample you approve." },
      { q: "Is Graphy a good replacement for wallpaper?", a: "For a feature wall, many people prefer it: there are no joins, nothing to peel, and the pattern is made for your wall alone." },
      { q: "Can Graphy be used outside?", a: "We plan it for interior walls. For an outside wall, a finish such as Graffiato or Rockwall is the better choice." },
      { q: "Which cities do you work in?", a: "Islamabad and Rawalpindi first, then Lahore and Karachi. Ask us about other cities." },
    ],
  },
  "velvet-texture": {
    overview: [
      "Velvet Texture is a decorative interior coating with metallic pigment. Two tones sit together on the wall, and the shade seems to move as the light changes or as you walk past it.",
      "It suits a wall that is lit in the evening, such as a lounge feature wall, a lobby or a boutique. The surface is smooth, so it is also easy to live with.",
    ],
    madeOf: ["A metallic decorative coating tinted to your shade", "A base coat in a matching tone", "Smooth putty and primer underneath"],
    steps: [
      ["Smooth the wall", "The wall is levelled with putty and sanded so the sheen is not broken by bumps."],
      ["Prime and base coat", "A primer and a base coat in a matching tone go on first."],
      ["First coat", "The first coat of Velvet is applied evenly by roller or trowel."],
      ["Build the effect", "A second coat is worked in circular or cross-hatch strokes to create the velvet movement."],
      ["Dry and cure", "The room is left to dry between coats and to cure before furniture goes back."],
    ],
    limits: ["Velvet is an interior finish.", "The wall needs to be dry, clean and smooth first, because a metallic sheen shows every flaw.", "A small touch-up can show; a full wall is repainted to keep the tone even."],
    care: ["Wipe with a soft damp cloth.", "Do not use abrasive pads or strong chemical cleaners.", "Keep the wall dry and free of leaks."],
    faqs: [
      { q: "Which colours are available?", a: "Gold, silver, bronze and pearl are the most common, and a custom tint can be matched on a sample." },
      { q: "How is Velvet different from Nova Paint?", a: "Nova Paint is a soft, suede-like matte finish. Velvet adds a metallic sheen that shifts with the light." },
      { q: "How long does a room stay out of use?", a: "Usually a short time. The coats need a few hours between them and about a day or two to cure. We confirm the schedule after seeing the wall." },
      { q: "Can Velvet go on an outside wall?", a: "We plan it for interior walls only." },
    ],
  },
  limewash: {
    overview: [
      "Limewash is one of the oldest wall coatings: slaked lime thinned with water and brushed on in layers. It dries to a chalky, cloudy matte surface.",
      "Because it lets moisture vapour pass, it suits older masonry, courtyards and calm natural interiors.",
    ],
    madeOf: ["Lime putty or lime-based mineral paint", "Alkali-stable mineral pigments", "A mineral primer on surfaces that need it"],
    steps: [
      ["Check the surface", "Lime bonds best to porous mineral surfaces."],
      ["Prepare", "Remove flaking paint and prime sealed surfaces."],
      ["Dampen", "The wall is lightly misted where required."],
      ["Brush layers", "Thin crossed strokes are built up coat by coat."],
      ["Cure", "The lime hardens gradually as it reacts with air."],
    ],
    limits: ["It can rub off slightly, especially in busy areas.", "It stains more easily than acrylic paint.", "Colour looks darker wet and dries much lighter."],
    care: ["Dust gently; do not scrub.", "Brush on a fresh coat to refresh.", "Protect from direct water splashes."],
    faqs: [{ q: "Does limewash work over acrylic paint?", a: "Not directly. A mineral primer is needed, or the old paint should be removed." }],
  },
  "sand-texture": {
    overview: [
      "Sand Texture is a fine, even grain coating with a matte look. It gives exterior walls more body than paint at a modest cost.",
      "It is well suited to long boundary walls, side and rear elevations and plazas.",
    ],
    madeOf: ["Acrylic or cement-based binder", "Graded fine sand", "Primer and weather-resistant colour"],
    steps: [
      ["Prepare", "Clean the wall and fill cracks."],
      ["Prime", "Apply an exterior primer."],
      ["Apply", "The sand coat is rolled, trowelled or sprayed evenly."],
      ["Dry", "Allow to dry, protected from rain."],
      ["Colour", "Finish with exterior colour or sealer as specified."],
    ],
    limits: ["It hides only small imperfections.", "Light shades show road dust and water streaks.", "It cannot stop seepage."],
    care: ["Hose down occasionally.", "Recoat colour when it looks tired.", "Keep drainage and copings in good repair."],
    faqs: [{ q: "Is it the cheapest texture?", a: "It is the lowest-priced finish in our range. The rate at the top of this page is the current one." }],
  },
  "epoxy-flooring": {
    overview: [
      "Epoxy flooring is a two-part resin that cures into a hard, joint-free layer over a prepared concrete floor.",
      "It is used in garages, showrooms, warehouses, clinics and modern homes where easy cleaning matters. Solid, flake and metallic looks are possible.",
    ],
    madeOf: ["Epoxy resin and hardener", "Primer and filler for cracks", "Colour pigments, flakes or metallic powders, with a topcoat"],
    steps: [
      ["Test the slab", "Moisture, soundness and level are checked."],
      ["Grind", "The concrete is ground to open its surface."],
      ["Repair & prime", "Cracks and holes are filled and the floor primed."],
      ["Pour the resin", "The mixed epoxy is spread and de-aired."],
      ["Topcoat & cure", "A topcoat is applied and traffic is kept off while it cures."],
    ],
    limits: ["Moisture rising through the slab can lift the coating.", "Strong sunlight can yellow epoxy.", "Glossy floors can be slippery when wet unless a grip additive is used."],
    care: ["Sweep grit regularly to avoid scratches.", "Mop with a neutral cleaner.", "Use mats under sharp or heavy points."],
    faqs: [{ q: "Why does the price vary?", a: "Thickness, system type, design and the condition of the slab change the material and labour needed." }],
  },
};
