# Photography Manifest

> **Deferred task.** Every other stage of this blueprint is complete. The 61
> photographs below have not been generated because the image API available
> during the build had zero quota. Every path is already referenced from
> configuration under `src/content/`, so generating these files into
> `public/images/` completes the blueprint with **no code changes**.
>
> Delete this file once the photography exists.

---

## How to use this manifest

Photography Generation follows `.hubzero/experience/photography.md`. Style is
set by the Luxury design language's Photography Language, not by this
document — it is restated once below as the **house style**, and each image
adds only its subject.

**Every prompt is: house style + subject.** Do not vary the house style
between images; cohesion across the site depends on it.

### House style (prepend to every subject prompt)

> Generate a photograph that is editorial-quality, realistic, and commercially
> believable — the kind of image a small architectural developer would license
> for its own website. Controlled, refined natural light rather than bright
> generic lighting: overcast, low sun, or directional window light. Material,
> texture and atmosphere rendered with the care of a print campaign. A muted,
> low-chroma palette of granite grey, bone, lime plaster, weathered oak,
> marram green and cold Atlantic water. Composition intentional and
> architecture-aware, with generous negative space; never centred stock
> framing. Full-frame camera, prime lens, shallow depth of field only where it
> serves the subject. No people unless the subject states otherwise. Do not
> include any text, lettering, signage, logos, watermarks, or identifiable
> real brands, people or locations.

### Setting

The Vellan Coast is a **fictional** twenty-mile Atlantic coastline in
south-west England: granite headlands, a south-facing sand bay, a working
fishing harbour with granite bonded warehouses, an inland oak valley above an
estuary, and a dune peninsula. Cornish in character, but no real place.

### Output

Save as **progressive JPEG, quality 82**, at the dimensions given. Filenames
and paths must match exactly.

---

## 1. Home — 3 images

| Path | Aspect | Dimensions |
| --- | --- | --- |
| `public/images/home/hero.jpg` | 16:9 | 2560 × 1440 |

**Alt:** A granite and glass house on a headland at dusk, seen from the air with the Atlantic beyond it.

**Subject:** Aerial view at dusk of a long, low single-storey house of
dry-jointed grey granite and oak-framed glass, standing on a level quarried
shelf at the edge of an Atlantic granite headland. The house sits low against
the land; its flat roof is a thin dark plane. Beyond and below it the ocean
runs to a clean horizon under a deep blue-grey sky, with the last warm light
low in the west. Heath and marram grass on the headland. No roads, no other
buildings.

| Path | Aspect | Dimensions |
| --- | --- | --- |
| `public/images/home/orbit-still.jpg` | 16:9 | 2560 × 1440 |

**Alt:** An aerial view of Vellan House on its granite shelf, the lap pool and courtyard visible beside it.

**Subject:** High aerial drone view, looking down at an angle, of the same
long low granite-and-glass house on its quarried stone shelf above Atlantic
cliffs. From above: thin flat roof planes, a narrow sheltered rectangular
courtyard on the landward side, and a twenty-metre lap pool cut into the pale
granite shelf beside the house, its water dark blue-green. Heath, marram and
granite outcrops around it; a fine gravel drive curving away inland. Late
afternoon, long soft shadows.

> This is the still composition shown in place of the three-dimensional
> sequence on reduced-motion and lower-powered devices. It should read as the
> same building the scene renders — grey granite spine, glazed western
> elevation, courtyard to the east, pool on the shelf.

| Path | Aspect | Dimensions |
| --- | --- | --- |
| `public/images/home/practice.jpg` | 4:5 | 1200 × 1500 |

**Alt:** A workbench in a coastal atelier with drawings, stone samples and oak offcuts under a north window.

**Subject:** A working architectural atelier bench under flat north light:
rolled and flat technical drawings, cut granite samples, oiled oak offcuts, a
scale rule, a pencil. Quiet, uncluttered, no screens. Worn timber bench top.

---

## 2. Chapters — 6 images

All **3:4, 1200 × 1600.** These run as a pinned horizontal sequence on
desktop and a vertical sequence on mobile, so each must read at both a
portrait and a near-square crop. Keep the subject away from the extreme top
and bottom.

| Path | Alt | Subject |
| --- | --- | --- |
| `public/images/chapters/architecture.jpg` | A granite spine wall meeting an oak-framed opening, photographed against a bright coastal sky. | A dry-jointed grey granite wall meeting a tall oak window frame at a clean junction, photographed from below against a bright, softly overcast coastal sky. The stone is the subject; the sky is negative space. |
| `public/images/chapters/interior.jpg` | A calm interior of oiled oak, lime plaster and honed granite, lit by a single tall opening. | A calm, almost empty interior: honed granite floor, oiled oak ceiling boards, pale lime-plastered wall, and one tall opening admitting soft directional daylight across the plaster. One low bench, nothing else. |
| `public/images/chapters/lifestyle.jpg` | A boot room with wet oilskins, a stone floor and a door open onto a windy dune path. | A boot room in use: wet oilskins on iron hooks, salt-stained boots on a stone floor, a towel over a rail, and a half-open door onto a windy marram dune path with grey light beyond. Lived-in, not styled. |
| `public/images/chapters/amenities.jpg` | A well-ordered plant room with copper pipework and labelled valves, lit by a high window. | A meticulously ordered domestic plant room: copper pipework, a heat-pump manifold, brass valves, clean insulation, lit by one high window. Industrial precision, no clutter, no branding of any kind. |
| `public/images/chapters/neighbourhood.jpg` | A coastal lane between granite walls, leading toward the sea between wind-shaped hedgerows. | A narrow coastal lane running between dry-stone granite walls and wind-shaped hedgerows, dipping toward a grey sea at the end of the frame. Flat, soft afternoon light. |
| `public/images/chapters/investment.jpg` | A wide winter view along an undeveloped coastline, headlands receding into pale light. | A wide winter view along an entirely undeveloped coastline, three or four headlands receding into pale haze, cold flat sea. No buildings anywhere in frame. |

---

## 3. Neighbourhoods — 5 images

All **16:9, 2400 × 1350.** Used full-bleed behind the page hero and cropped
to 16:10 on cards, so keep the horizon off centre and leave the upper third
uncluttered for the overlaid heading.

| Path | Alt | Subject |
| --- | --- | --- |
| `public/images/neighbourhoods/trevance-head.jpg` | A granite headland falling to the Atlantic in low evening light, with a level shelf of cut stone near the cliff edge. | A high granite headland dropping to the Atlantic, with a visible flat shelf of quarried stone near the cliff edge. Low evening light raking across the rock; heath and gorse behind. |
| `public/images/neighbourhoods/carrowen-bay.jpg` | A wide south-facing sand bay at low tide, with protected dunes and a low village roofline behind them. | A wide south-facing sand bay at low tide, wet sand reflecting a soft sky, a protected marram dune line, and the low slate rooflines of a small village set well back behind the dunes. |
| `public/images/neighbourhoods/wynstowe.jpg` | A granite harbour quay at first light with moored fishing boats and tall bonded warehouses behind. | A working granite harbour at first light: small fishing boats moored against the quay wall, ropes and crates on the stone, and tall nineteenth-century granite bonded warehouses with regular window openings rising behind. |
| `public/images/neighbourhoods/alderleigh-valley.jpg` | Sessile oak woodland above an estuary in soft morning light, with a stone barn among the trees. | Sessile oak woodland on a valley side above a tidal estuary, soft filtered morning light through the canopy, and the slate roof of a stone barn just visible among the trees. |
| `public/images/neighbourhoods/penhallow-point.jpg` | A low dune peninsula reaching into the Atlantic, held by marram grass, with a single low roofline just visible. | A narrow dune peninsula reaching a mile into the Atlantic, its spine held by marram grass, water on both sides, and a single very low dark roofline barely breaking the dune crest. |

---

## 4. Advisors — 4 portraits

All **4:5, 1200 × 1500.** One lighting treatment across all four: soft
directional daylight, plain architectural backgrounds, no studio backdrops,
no props, neutral clothing in the site palette. Natural, composed, not
smiling for the camera. Waist-up or head-and-shoulders.

| Path | Alt | Subject |
| --- | --- | --- |
| `public/images/advisors/marisa-ellory.jpg` | Marisa Ellory, founding partner at Velora Properties, photographed in natural window light against a plain stone wall. | Portrait of a woman in her early fifties, founding partner of a small architectural developer. Short greying hair, dark roll-neck. Photographed in natural window light against a plain granite wall. Composed, direct, unsmiling. |
| `public/images/advisors/caleb-ashworth.jpg` | Caleb Ashworth, partner for the Vellan Coast at Velora Properties, photographed outdoors in overcast coastal light. | Portrait of a man in his forties, photographed outdoors on a coast path in flat overcast light, wind in his hair, wearing a plain waxed jacket over a grey jumper. Weathered, at ease outdoors. |
| `public/images/advisors/ines-doray.jpg` | Ines Doray, director of private sales at Velora Properties, photographed in soft daylight beside a tall window. | Portrait of a woman in her late thirties beside a tall warehouse window, soft daylight falling across one side of her face, wearing a fine dark knit. Calm and precise. |
| `public/images/advisors/rufus-kenward.jpg` | Rufus Kenward, director of land and investment at Velora Properties, photographed against a bare plastered wall. | Portrait of a man in his fifties against a bare lime-plastered wall, soft directional daylight, wearing an unstructured wool jacket over an open-collar shirt. Considered, slightly wry. |

---

## 5. Residences — 28 images

Heroes are **16:9, 2400 × 1350** (full-bleed page hero; keep the upper third
clear for the overlaid title). Gallery images are **3:2, 1800 × 1200**.

### Vellan House — Trevance Head, cliff-top, granite and glass, completed 2024

| Path | Aspect | Alt | Subject |
| --- | --- | --- | --- |
| `public/images/residences/vellan-house-hero.jpg` | 16:9 | A long, low cliff-top house of granite and oak-framed glass on a headland at dusk, the Atlantic beyond it. | Ground-level three-quarter view at dusk of a long low house on a granite headland: a dry-jointed granite spine wall running the length of the building, a nine-metre glazed western elevation in oak frames, a thin flat roof with a short overhang, warm interior light just showing. Atlantic horizon behind. |
| `public/images/residences/vellan-house-interior.jpg` | 3:2 | The western living room of Vellan House, with a dry-jointed granite wall, oiled oak floor and full-height glazing onto the sea. | Interior of a long living room: one wall of dry-jointed grey granite, oiled oak floorboards, and a full-height glazed elevation in oak frames looking straight out to a grey-blue sea. Minimal furniture — one long table, two chairs. Cool daylight. |
| `public/images/residences/vellan-house-detail.jpg` | 3:2 | A close view of dry-jointed granite meeting an oak window frame, with low evening light raking across the stone. | Tight material study: the junction where dry-jointed grey granite meets a chamfered oak window frame, low evening light raking across the stone to reveal its cut faces. Shallow depth of field. |
| `public/images/residences/vellan-house-pool.jpg` | 3:2 | A twenty-metre lap pool cut into a granite quarry shelf beside the house, level with the horizon. | A long, narrow twenty-metre lap pool set into a pale granite quarry shelf, its far edge apparently level with the sea horizon beyond. Still dark water, granite coping, marram grass at the edges. Late light. |

### Coreen Ridge — Trevance Head, sheltered courtyard house, completed 2022

| Path | Aspect | Alt | Subject |
| --- | --- | --- | --- |
| `public/images/residences/coreen-ridge-hero.jpg` | 16:9 | A stepped courtyard house on a sheltered hillside, rendered walls and granite facing, with an estuary beyond. | A house stepping down a sheltered green hillside in three levels, lime-rendered walls with granite facing, flat roofs used as terraces, a tidal estuary in the middle distance. Soft, windless afternoon light. |
| `public/images/residences/coreen-ridge-courtyard.jpg` | 3:2 | A walled granite courtyard in morning light, with a single olive tree and a lime concrete floor. | A small walled courtyard faced in grey granite, poured lime-concrete floor, one mature tree in a square opening, morning light on one wall and deep shade on the other. |
| `public/images/residences/coreen-ridge-interior.jpg` | 3:2 | An open living space with oak floors and a long horizontal window framing the estuary. | An open living space with wide oak boards, plain plaster walls, and one long horizontal window framing an estuary and wooded far bank like a picture. Restrained furniture. |

### The Salt Rooms — Carrowen Bay, dune-line timber house, seasonal, completed 2021

| Path | Aspect | Alt | Subject |
| --- | --- | --- | --- |
| `public/images/residences/the-salt-rooms-hero.jpg` | 16:9 | A low larch-clad house behind marram grass on a dune line, its terrace level with the sand of a wide bay. | A low silvered-larch house sitting just behind the first line of marram on a dune, its timber terrace level with the sand of a wide bay, no road between house and beach. Late afternoon, warm side light. |
| `public/images/residences/the-salt-rooms-interior.jpg` | 3:2 | A pale Douglas fir sitting room, one room deep, with open glazing facing the sea and light from both sides. | A pale Douglas fir sitting room, only one room deep, so daylight enters from both front and back. Open glazed doors onto sand, linen upholstery, salt-bleached timber. |
| `public/images/residences/the-salt-rooms-terrace.jpg` | 3:2 | A weathered timber terrace at beach level with marram grass in the foreground and evening light on the water. | A weathered timber deck at beach level, marram grass in the near foreground, two simple timber chairs, and low evening light lying flat across wet sand and water. |

### Alderleigh Barn — Alderleigh Valley, 1840s stone barn conversion, completed 2020

| Path | Aspect | Alt | Subject |
| --- | --- | --- | --- |
| `public/images/residences/alderleigh-barn-hero.jpg` | 16:9 | A long stone barn with a new oak roof standing in a walled yard, oak woodland rising behind it. | A long nineteenth-century rubble-stone threshing barn with a new slate roof on oak structure, standing in a walled stone yard, mature oak woodland rising behind. Slim steel-framed windows in the original openings. Soft valley light. |
| `public/images/residences/alderleigh-barn-interior.jpg` | 3:2 | The undivided interior of a stone barn open to its oak trusses, with a freestanding oak structure standing clear of the walls. | The interior of a converted barn left as a single long volume open to new oak trusses, with a freestanding two-storey oak structure standing clear of the stone walls and roof. Reclaimed stone flag floor. |
| `public/images/residences/alderleigh-barn-land.jpg` | 3:2 | Laid hedgerows and paddock in soft valley light, with sessile oak woodland at the boundary. | Traditionally laid hedgerows enclosing a rough paddock, sessile oak woodland along the boundary, soft filtered valley light, no buildings in frame. |

### Penhallow Dune House — Penhallow Point, piled dune house, completed 2023

| Path | Aspect | Alt | Subject |
| --- | --- | --- | --- |
| `public/images/residences/penhallow-dune-house-hero.jpg` | 16:9 | A low char-treated timber house set into a dune, its roof below the dune crest, with the Atlantic behind. | A very low house clad in char-treated black larch, set into a marram dune with its roof held below the dune crest, Atlantic water visible on two sides behind it. Flat bright overcast light. |
| `public/images/residences/penhallow-dune-house-interior.jpg` | 3:2 | A long interior spine with polished concrete floors and doors opening to north and south light. | A long internal circulation spine with polished concrete floors, doors opening off both sides, cool north light on one side and warm south light on the other meeting in the middle. |
| `public/images/residences/penhallow-dune-house-dune.jpg` | 3:2 | Marram grass and sea holly on a managed dune at first light, with a low timber roofline just visible. | Marram grass, sea holly and burnet rose on a managed dune at first light, with a very low dark timber roofline just breaking the horizon of the dune. |

### Number Nine, Wynstowe Quay — bonded warehouse apartment, completed 2019

| Path | Aspect | Alt | Subject |
| --- | --- | --- | --- |
| `public/images/residences/number-nine-wynstowe-quay-hero.jpg` | 16:9 | A granite bonded warehouse on a working harbour quay at dawn, with tall restored window openings on its upper floors. | A tall nineteenth-century granite bonded warehouse standing directly on a working harbour quay at dawn, with restored full-height window openings on its upper two floors, moored fishing boats in the foreground. |
| `public/images/residences/number-nine-wynstowe-quay-interior.jpg` | 3:2 | A top-floor living space under a restored king-post roof, with cast-iron columns and pine boards. | A top-floor apartment living space beneath a restored king-post timber roof, slender cast-iron columns, restored pine floorboards, thick granite reveals at the windows. |
| `public/images/residences/number-nine-wynstowe-quay-harbour.jpg` | 3:2 | The view from a tall warehouse window across moored fishing boats to the harbour wall. | The view out from inside a tall granite window reveal, across moored working fishing boats to a granite harbour wall and grey sea beyond. Framed by the thickness of the wall. |

### The Glasshouse at Marren — Alderleigh Valley, 1886 glasshouse, seasonal, completed 2022

| Path | Aspect | Alt | Subject |
| --- | --- | --- | --- |
| `public/images/residences/the-glasshouse-at-marren-hero.jpg` | 16:9 | A restored Victorian glasshouse in a walled garden at dusk, warm light inside its cast-iron frame. | A restored Victorian cast-iron glasshouse standing in a walled brick garden at dusk, warm light glowing inside the glass, an old vine visible against the roof panes. |
| `public/images/residences/the-glasshouse-at-marren-interior.jpg` | 3:2 | The interior of a glasshouse residence with a masonry pavilion inside the glass envelope and an old vine overhead. | Inside a glasshouse converted to a residence: a solid masonry pavilion standing free within the glass envelope, York stone floor, a mature grape vine trained along the cast-iron roof structure overhead. |
| `public/images/residences/the-glasshouse-at-marren-garden.jpg` | 3:2 | A walled garden in soft valley light, with espaliered fruit against warm brick. | A walled kitchen garden in soft valley light: espaliered fruit trees trained flat against warm old brick, gravel paths, low box edging. |

### The Bond Loft — Wynstowe Quay, two-bedroom loft, seasonal, completed 2018

| Path | Aspect | Alt | Subject |
| --- | --- | --- | --- |
| `public/images/residences/the-bond-loft-hero.jpg` | 16:9 | A granite quayside building with steel-framed upper windows and a concealed roof terrace behind its parapet. | A modest granite quayside warehouse building, steel-framed windows across its upper floor, a stone parapet above concealing a roof terrace. Working harbour clutter at street level. |
| `public/images/residences/the-bond-loft-interior.jpg` | 3:2 | A long harbour-facing room with restored pine boards, a plain plastered wall and a steel-framed window. | A single long harbour-facing room: restored pine floorboards, one plain lime-plastered wall, a black steel-framed window looking onto masts and water. Sparse, warm, small. |
| `public/images/residences/the-bond-loft-terrace.jpg` | 3:2 | A small roof terrace behind a granite parapet, looking across harbour rooftops to the water. | A small private roof terrace enclosed by a granite parapet, two chairs and a low table, looking out across slate harbour rooftops to open water. Early evening. |

### Sennen Fold — Carrowen Bay, courtyard house, reserved, completed 2026

| Path | Aspect | Alt | Subject |
| --- | --- | --- | --- |
| `public/images/residences/sennen-fold-hero.jpg` | 16:9 | A lime-rendered courtyard house set low behind dunes, its chimney and hedge line visible from the bay. | A lime-rendered house folded around a courtyard and set low behind a dune, so that from the bay only a chimney, a roof edge and a wind-clipped hedge are visible above the marram. |
| `public/images/residences/sennen-fold-courtyard.jpg` | 3:2 | A sheltered courtyard with lime-rendered walls, an oak bench and a narrow framed strip of sea beyond. | A sheltered courtyard enclosed by lime-rendered walls, lime-concrete paving, a single long oak bench, and a narrow deliberate slot in the far wall framing a strip of sea. |
| `public/images/residences/sennen-fold-interior.jpg` | 3:2 | A calm interior with lime concrete floors and full-height timber glazing onto a courtyard. | A calm interior with poured lime-concrete floors, plain plaster, and full-height timber-framed glazing onto a sheltered courtyard. Even, shadowless daylight. |

---

## 6. Journal — 6 images

All **16:9, 2000 × 1125.**

| Path | Alt | Subject |
| --- | --- | --- |
| `public/images/journal/what-the-vellan-coast-asks-of-a-house.jpg` | Salt-weathered oak and granite detailing on a coastal house, photographed in flat overcast light. | A close architectural detail of salt-weathered silvered oak cladding meeting grey granite, marine-grade stainless fixings visible, photographed in flat bright overcast light. |
| `public/images/journal/buying-on-the-vellan-coast.jpg` | A quiet study table with a survey drawing, a set of keys and a coffee cup in soft daylight. | A quiet table in soft window light: an unrolled survey drawing weighted at the corners, a plain set of keys, a cup of coffee, a fountain pen. No screens, no text legible. |
| `public/images/journal/the-2026-vellan-coast-market.jpg` | A wide view of a coastline in flat winter light, headland and estuary receding into haze. | A wide, cool, flat-light winter view along a coastline, a headland and the mouth of an estuary receding into pale haze. Empty, still, undramatic. |
| `public/images/journal/selling-a-designed-house.jpg` | An empty, carefully composed room in early morning light, with a single chair and a long window. | An empty but carefully composed room in early morning light: one designer chair, bare oak floor, a long horizontal window, a shaft of light across the wall. |
| `public/images/journal/why-we-build-in-granite-oak-and-glass.jpg` | A material study: dry-jointed granite, oiled oak and a pane of glass meeting in raking light. | A flat-lay-style material study on a workbench: a cut block of grey granite, an oiled oak sample, and a pane of glass overlapping, lit by hard raking light that exposes every texture. |
| `public/images/journal/coastal-land-what-to-check.jpg` | An unbuilt coastal plot marked with survey pegs, rough grass and a distant headland in flat light. | An unbuilt coastal plot: rough grass and gorse, a line of timber survey pegs with orange twine, a distant headland under flat grey light. No buildings. |

---

## 7. Collections — 6 images

All **16:9, 2400 × 1350.** These sit behind compact page heroes, so keep the
lower half quiet — the title and lead sit there.

| Path | Alt | Subject |
| --- | --- | --- |
| `public/images/collections/residences.jpg` | A stretch of coastline in evening light with a low modern house on the headland above it. | A stretch of coastline in evening light, with one low modern house just visible on the headland above the cliffs. The land, not the building, is the subject. |
| `public/images/collections/for-sale.jpg` | A granite and glass house on a level shelf above the sea, photographed in clear afternoon light. | A granite and glass house on a level shelf above the sea in clear afternoon light, seen from the landward side, its front door and approach visible. |
| `public/images/collections/seasonal.jpg` | A timber terrace at beach level with open doors and low evening light across the sand. | A timber terrace at beach level with open glazed doors behind it, towels over a rail, low evening light lying flat across the sand. Warm, lived-in, unstyled. |
| `public/images/collections/neighbourhoods.jpg` | The Vellan Coast seen from the air in flat morning light, headland, bay and estuary in one frame. | A high aerial view along a twenty-mile coastline in flat morning light, showing a granite headland, a sand bay, and the mouth of an estuary in a single frame. |
| `public/images/collections/advisors.jpg` | The map room of the Velora atelier, flat files and rolled drawings lit by a tall quayside window. | An architectural map room: a wall of wide flat files, rolled drawings in racks, a large plan chest, lit by one tall multi-paned quayside window. |
| `public/images/collections/journal.jpg` | A desk with survey drawings, a stone sample and a notebook, lit by flat north light. | A working desk under flat north light: layered survey drawings, a cut granite sample as a paperweight, a plain notebook, a pencil. No legible text. |

---

## 8. About and Contact — 3 images

| Path | Aspect | Dimensions | Alt | Subject |
| --- | --- | --- | --- | --- |
| `public/images/about/hero.jpg` | 16:9 | 2400 × 1350 | The Velora atelier on Wynstowe quay at first light, its shutters open onto the harbour. | A granite bonded-warehouse atelier directly on a working harbour quay at first light, its timber shutters folded open onto the water, a light on inside. Boats and mooring ropes in the foreground. |
| `public/images/about/atelier.jpg` | 4:3 | 1600 × 1200 | A map room lined with flat files and rolled drawings, lit by a tall quayside window. | The interior of an architectural map room lined with wide flat files and racks of rolled drawings, a long plan table in the centre, lit by one tall quayside window with harbour light beyond. |
| `public/images/about/atelier-window.jpg` | 16:9 | 2400 × 1350 | A tall quayside window in the Velora atelier, looking out over moored boats in flat morning light. | Looking out through a tall multi-paned quayside window from inside a plain working office, across moored fishing boats to a granite harbour wall, in flat morning light. |

---

## Verification after generation

1. `npm run build` — confirm no image is missing.
2. Walk every route and confirm no broken images and no `/_next/image` 400s
   in the console.
3. Confirm the set reads as one commission: the same light, the same palette,
   the same restraint. Any image that could be removed without loss should be.
4. Delete this file.
