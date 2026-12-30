export const shop = {
  name: "Kachemak Auto Specialties",
  shortName: "Kachemak Auto",
  tagline: "12-volt specialists, Homer, Alaska",
  phone: "(907) 630-1486",
  phoneHref: "tel:+19076301486",
  smsHref: "sms:+19076301486",
  email: "kautospec@gmail.com",
  street: "41551 Wandering St Unit 4",
  city: "Homer, AK 99603",
  coords: "59.67195° N / 151.44399° W",
  hours: [
    { day: "Monday – Friday", time: "9:00 AM – 6:00 PM" },
    { day: "Saturday", time: "Closed" },
    { day: "Sunday", time: "Closed" },
  ],
  mapUrl:
    "https://www.google.com/maps/dir/?api=1&destination=41551+Wandering+St+Unit+4+Homer+AK+99603",
} as const;

export const shopAddress = `${shop.street}, ${shop.city}`;

export const shopMapLinks = {
  apple: `https://maps.apple.com/?q=${encodeURIComponent(shop.name)}&address=${encodeURIComponent(shopAddress)}`,
  google: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${shop.name}, ${shopAddress}`)}`,
} as const;

export const navLinks = [
  { label: "Services", to: "/services" },
  { label: "Gallery", to: "/gallery" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

export const photos = {
  hero: "/images/f150-snow-led.jpg",
  beamComparison: "/images/f150-beam-comparison.jpg",
  bayHeadlightAlignment: "/images/bay-headlight-alignment.jpg",
  ownerPortrait: "/images/kyler-mahoney-owner.jpg",
  silveradoRemoteStartInstall: "/images/silverado-remote-start-install.jpg",
  snowLed: "/images/f150-snow-led.jpg",
  bulbHousing: "/images/lucas-bulb-housing.jpg",
  bulbWorkbench: "/images/lucas-bulb-workbench.jpg",
  arcticStartLineup: "/images/arctic-start-lineup.png",
  aftermarketLightingLineup: "/images/aftermarket-lighting-lineup.png",
  ledHeadlightLineup: "/images/led-headlight-lineup-card.png",
  carAudioLineup: "/images/car-audio-lineup-card.png",
  truckAccessoriesLineup: "/images/truck-accessories-lineup-card.png",
  rustPreventionLineup: "/images/rust-prevention-lineup-card.png",
  morimotoPod: "/images/morimoto-4banger-pod.jpg",
  harnessBench1: "/images/harness-bench-1.jpg",
  harnessBench2: "/images/harness-bench-2.jpg",
  harnessBench3: "/images/harness-bench-3.jpg",
  harnessBench4: "/images/harness-bench-4.jpg",
  harnessBench5: "/images/harness-bench-5.jpg",
  harnessInCab: "/images/harness-in-cab.jpg",
  cmxBladeAlMounted: "/images/cmx-blade-al-mounted.jpg",
  arcticStartHoodDecal: "/images/arctic-start-hood-decal.jpg",
  rollupTonneau: "/images/rollup-tonneau.jpg",
  trifoldTonneau: "/images/trifold-tonneau.jpg",
  hardFoldingTonneau: "/images/hard-folding-tonneau.jpg",
  bedLiner: "/images/bed-liner.jpg",
  stepBars: "/images/step-bars.jpg",
  mudFlaps: "/images/mud-flaps.jpg",
  truckRack: "/images/truck-rack.jpg",
  runningBoards: "/images/running-boards.jpg",
} as const;

export type ServiceSlug =
  | "remote-starts"
  | "aftermarket-lighting"
  | "led-headlight-conversions"
  | "car-audio"
  | "truck-accessories"
  | "rust-prevention";

export type Service = {
  slug: ServiceSlug;
  number: string;
  title: string;
  tagline: string;
  blurb: string;
  detail: string;
  includes: string[];
  image?: string;
  imageAlt?: string;
  tileImage?: string;
  tileImageAlt?: string;
  icon: "radio" | "lightbulb" | "sun" | "audio" | "truck" | "shield";
};

export const services: Service[] = [
  {
    slug: "remote-starts",
    number: "01",
    icon: "radio",
    title: "Arctic Start Remote Starts",
    tagline: "Warm cab before you step outside",
    blurb:
      "Arctic Start remote start systems, professionally installed and programmed specifically for your vehicle so it starts clean in Alaska winters and never throws a dash light.",
    image: photos.arcticStartLineup,
    imageAlt:
      "Arctic Start remote lineup: Flex 1, Flex 2, Bolt 2, Edge 3X, and Drone X2 with DroneMobile smartphone control",
    detail:
      "We install Arctic Start one-way and two-way remotes, long-range kits and Drone Mobile phone modules for gas and diesel rigs. Every job gets a tach and voltage check, a hood safety switch, and a shutdown that respects your factory alarm.",
    includes: [
      "Arctic Start remotes and Drone Mobile",
      "Diesel and gas, automatic",
      "1 way and 2 way remotes with up to 2-mile range",
      "DroneMobile smartphone app control with unlimited range",
      "Factory fob and alarm integration",
    ],
  },
  {
    slug: "aftermarket-lighting",
    number: "02",
    icon: "lightbulb",
    title: "Aftermarket Lighting",
    tagline: "See the moose before the moose sees you",
    image: photos.morimotoPod,
    imageAlt: "Yellow tube-mounted Morimoto 4Banger combo-beam LED pod light",
    tileImage: photos.aftermarketLightingLineup,
    tileImageAlt:
      "Aftermarket lighting lineup: Rigid SR-Series and E-Series light bars, Morimoto 4Banger and 1Banger pods, Diode Dynamics SS3 and SS5 LED pods, and Vision X Light Cannon and CR-7 Pro pods",
    blurb:
      "Light bars, pods and ditch lights wired to a proper switch panel with relays, fuses and weather-sealed connections that survive the coast.",
    detail:
      "Morimoto, AlphaRex, Rigid, Baja Designs, Diode Dynamics, Vision X, KC HiLiTES, GTR Lighting and Lucas Lighting hardware mounted on custom brackets, properly aimed down the road. We keep your beam patterns legal for the highway and bright for the trail.",
    includes: [
      "Aftermarket headlight & tail light housings (Morimoto XB, AlphaRex)",
      "Plug-and-play LED headlight & fog bulb upgrades",
      "Light bars, ditch lights & LED pods",
      "Factory-style switches and clean relay/fused wiring",
      "Proper beam aiming on every headlight install",
      "Amber/white options for fog & snow",
      "Auxiliary battery and dual-battery wiring",
    ],
  },
  {
    slug: "led-headlight-conversions",
    number: "03",
    icon: "sun",
    title: "LED Headlight Conversions",
    tagline: "Sharp cutoff, no glare, no dash errors",
    image: photos.bulbHousing,
    imageAlt:
      "Lucas Lighting LED bulb seated in a factory Ford headlight housing",
    tileImage: photos.ledHeadlightLineup,
    tileImageAlt:
      "Kachemak Auto Specialties LED Headlight Conversions lineup featuring Lucas Lighting L3 and L5, Morimoto 2Stroke 4.0, and GTR Lighting Ultra 3 bulbs",
    blurb:
      "Lucas Lighting LED bulb upgrades plus projector and housing work, aimed on the wall so the cutoff stays clean and oncoming drivers stay happy.",
    detail:
      "A cheap bulb in a halogen housing scatters light. We install Lucas Lighting LED bulb upgrades with proper wall alignment, and we also do Morimoto projector retrofits and full housing swaps when the truck needs them. CAN-bus modules go in when the truck wants them, and cutoff height is checked on a marked wall before you drive away.",
    includes: [
      "Lucas Lighting LED bulb upgrades",
      "Wall alignment with a clean cutoff and no glare",
      "Morimoto projector retrofits",
      "Full LED housing replacements",
      "CAN-bus and anti-flicker modules",
      "Fog, tail and reverse LED upgrades",
    ],
  },
  {
    slug: "car-audio",
    number: "04",
    icon: "audio",
    title: "Car Audio",
    tagline: "Factory integration, modern features",
    tileImage: photos.carAudioLineup,
    tileImageAlt:
      "Kachemak Auto Specialties Car Audio & Electronics lineup featuring CarPlay stereos, speakers, subwoofers, amplifiers and DSPs, dash and backup cameras, sound deadening, and OEM integration",
    blurb:
      "Head units, amps, subs and sound deadening, tuned by ear in the truck instead of guessed at on a spec sheet.",
    detail:
      "Kenwood and JL Audio gear with Apple CarPlay and Android Auto, installed with proper power runs, fused at the battery, and doors sealed so the road noise stops fighting your music.",
    includes: [
      "Head units with CarPlay and Android Auto",
      "Amplifiers, subs and custom enclosures",
      "Speaker upgrades and door sound deadening",
      "Backup and trail cameras",
      "System tuning and gain setting",
    ],
  },
  {
    slug: "truck-accessories",
    number: "05",
    icon: "truck",
    title: "Truck Accessories",
    tagline: "Accessories for Alaska",
    tileImage: photos.truckAccessoriesLineup,
    tileImageAlt:
      "Kachemak Auto Specialties Truck Accessories lineup: tonneaus and racks, running boards with fender flares and mud flaps, all-weather floor mats and seat covers, B&W Tow & Stow hitch, and bed storage with a crossover toolbox and SwingCase",
    blurb:
      "Tonneau covers, running boards, hitches, toolboxes, and bed racks—fitted and wired cleanly so nothing rattles loose on rough Alaska roads.",
    detail:
      "We fit accessories to how you use the truck: gear hauling, boat launches, winter commuting. Hardware gets torqued to spec and every electrical add-on gets its own protected circuit.",
    includes: [
      "Bed racks, tonneau covers and canopies",
      "Running boards and rock sliders",
      "Winches, bumpers and recovery gear",
      "Hitches, trailer plugs and brake controllers",
      "Dash cams and backup cameras",
    ],
  },
  {
    slug: "rust-prevention",
    number: "06",
    icon: "shield",
    title: "Rust Prevention & Undercoating",
    tagline: "No rubberized tar, zero trapped moisture",
    tileImage: photos.rustPreventionLineup,
    tileImageAlt:
      "Kachemak Auto Specialties rust prevention lineup: frame and underbody coating, cavity fogging, and annual touch-ups",
    blurb:
      "Heavy-duty black lanolin undercoating—creeping into frame rails, seams, and wheel wells to stop rust from coastal salt air and winter brine.",
    detail:
      "We apply heavy-duty black lanolin-based undercoating. The non-drying, self-healing barrier creeps into seams and welds and stops existing surface rust, unlike rubberized coatings that crack and trap moisture. Coverage includes the full underbody, frame rails, crossmembers, wheel wells and rocker panels, plus interior door, tailgate and frame cavity fogging. It is built for Homer coastal salt air, Kachemak Bay moisture and Kenai Peninsula winter road brine, with quick annual touch-ups available.",
    includes: [
      "Full underbody, frame rails and crossmembers",
      "Wheel wells and rocker panels",
      "Door, tailgate and frame cavity fogging",
      "Black lanolin finish",
      "Annual touch-ups",
    ],
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Tell us the rig",
    body: "Send the year, make, model and what you want it to do. We reply with a straight answer on fitment and time in the bay.",
  },
  {
    step: "02",
    title: "Lock the build",
    body: "We quote the parts, the labor and the wiring plan before anything is ordered, so there are no surprises at pickup.",
  },
  {
    step: "03",
    title: "Install and hand off",
    body: "Everything is tested cold, aimed, tuned and cleaned up. You get a walkthrough of every switch and setting.",
  },
] as const;

export const pillars = [
  {
    title: "Winter-proven",
    body: "Every install gets a cold-start check. If it will not fire at zero degrees in our lot, it does not leave.",
  },
  {
    title: "Clean wiring",
    body: "Soldered, heat-shrunk and loomed. No scotch locks, no taped splices, no mystery draws on your battery.",
  },
  {
    title: "Factory-fit finish",
    body: "Trim panels go back the way they came out. Switch panels look like they were built into the dash.",
  },
] as const;

export const audiences = [
  {
    icon: "car" as const,
    title: "Everyday drivers",
    body: "A warm cab on a cold morning, headlights you can actually see with, and a stereo that sounds right on the drive to town.",
  },
  {
    icon: "mountain" as const,
    title: "Truck & off-road owners",
    body: "Light bars, pods, bed racks, winches and trail lighting wired to survive salt, snow and washboard roads.",
  },
  {
    icon: "speaker" as const,
    title: "Car audio enthusiasts",
    body: "Head units, amps, subs and sound deadening, tuned by ear in the cab instead of guessed at from a spec sheet.",
  },
  {
    icon: "briefcase" as const,
    title: "Local businesses",
    body: "Work trucks and small fleets: lighting, radios, cameras and trailer wiring, scheduled so the truck is not down when you need it.",
  },
];

export const brands = [
  "Arctic Start",
  "Drone Mobile",
  "Lucas Lighting",
  "Vision X",
  "Rigid Industries",
  "Baja Designs",
  "Morimoto",
  "Kenwood",
  "JL Audio",
  "Pioneer",
  "Alpine",
  "Kicker",
  "Sony",
  "Focal",
  "Rockford Fosgate",
  "Hertz",
  "Morel",
  "ARB",
] as const;

export type GalleryCategory =
  | "led-headlights"
  | "arctic-start"
  | "aftermarket-lighting"
  | "car-audio"
  | "truck-accessories"
  | "shop";

export type GalleryItem = {
  id: string;
  category: GalleryCategory;
  caption: string;
  alt: string;
  src?: string;
  span?: boolean;
  objectPosition?: string;
};

export const galleryFilters: { id: "all" | GalleryCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "led-headlights", label: "LED Headlights" },
  { id: "arctic-start", label: "Arctic Start" },
  { id: "aftermarket-lighting", label: "Lighting" },
  { id: "car-audio", label: "Audio" },
  { id: "truck-accessories", label: "Accessories" },
  { id: "shop", label: "Shop" },
];

export const galleryItems: GalleryItem[] = [
  {
    id: "beam-comparison",
    category: "led-headlights",
    src: photos.beamComparison,
    alt: "Side-by-side garage door beam comparison on a 2018 Ford F-150 at Kachemak Auto Specialties in Homer, AK: Lucas Lighting LED on the left, factory halogen on the right",
    caption: "F-150 · Lucas LED vs factory halogen",
    span: true,
  },
  {
    id: "snow-night",
    category: "led-headlights",
    src: photos.snowLed,
    alt: "2018 Ford F-150 in falling snow at night with crisp white LED headlights, photographed for Kachemak Auto Specialties in Homer, AK",
    caption: "F-150 · snowfall LED check",
  },
  {
    id: "bulb-housing",
    category: "led-headlights",
    src: photos.bulbHousing,
    alt: "Lucas Lighting LED bulb cleanly seated inside the factory Ford headlight housing at Kachemak Auto Specialties in Homer, AK",
    caption: "Lucas LED · factory housing",
  },
  {
    id: "bulb-bench",
    category: "led-headlights",
    src: photos.bulbWorkbench,
    alt: "Lucas Lighting gold-anodized LED bulb and braided driver on a dark workbench at Kachemak Auto Specialties in Homer, AK",
    caption: "Lucas Lighting · bulb and driver",
  },
  {
    id: "slot-arctic",
    category: "arctic-start",
    src: photos.silveradoRemoteStartInstall,
    caption: "Silverado · remote start install",
    alt: "Kyler installing a remote start under the dash of a Chevy Silverado at Kachemak Auto Specialties in Homer, AK",
    objectPosition: "50% 70%",
  },
  {
    id: "morimoto-pod",
    category: "aftermarket-lighting",
    src: photos.morimotoPod,
    caption: "Morimoto 4Banger · yellow combo beam",
    alt: "Yellow tube-mounted Morimoto 4Banger combo-beam LED pod light at Kachemak Auto Specialties in Homer, AK",
  },
  {
    id: "slot-audio",
    category: "car-audio",
    caption: "Car audio · photo slot ready",
    alt: "Photo slot ready for a car audio install",
  },
  {
    id: "slot-accessories",
    category: "truck-accessories",
    src: photos.rollupTonneau,
    caption: "Roll-up tonneau covers",
    alt: "Stock photo of a roll-up tonneau cover on a blue pickup, shown for truck accessories installed by Kachemak Auto Specialties in Homer, AK",
    objectPosition: "50% 50%",
  },
  {
    id: "slot-shop",
    category: "shop",
    src: photos.bayHeadlightAlignment,
    caption: "In the bay · LED cutoff alignment",
    alt: "LED low-beam cutoff on the white shop wall with blue painter's tape alignment marks at Kachemak Auto Specialties in Homer, AK",
    span: true,
    objectPosition: "50% 50%",
  },
  {
    id: "harness-bench-1",
    category: "arctic-start",
    src: photos.harnessBench1,
    caption: "Bench · custom remote start harness",
    alt: "Kyler building a custom remote start harness on the bench at Kachemak Auto Specialties in Homer, AK, with the GMT3 wiring diagram on an iPad",
    objectPosition: "50% 42%",
  },
  {
    id: "harness-bench-2",
    category: "arctic-start",
    src: photos.harnessBench2,
    caption: "Bench · CM-X clamped for wiring",
    alt: "Firstech CM-X module and harness clamped in a Quick-Grip beside the GMT3 wiring diagram at Kachemak Auto Specialties in Homer, AK",
    objectPosition: "50% 32%",
  },
  {
    id: "harness-bench-3",
    category: "arctic-start",
    src: photos.harnessBench3,
    caption: "Bench · colored harness connectors",
    alt: "Custom remote start harness with colored connectors on the bench at Kachemak Auto Specialties in Homer, AK",
    objectPosition: "50% 30%",
  },
  {
    id: "harness-bench-4",
    category: "arctic-start",
    src: photos.harnessBench4,
    caption: "Bench · GMT3 diagram and harness",
    alt: "GMT3 wiring diagram on an iPad and laptop while a custom remote start harness is built at Kachemak Auto Specialties in Homer, AK",
    objectPosition: "50% 34%",
  },
  {
    id: "harness-bench-5",
    category: "arctic-start",
    src: photos.harnessBench5,
    caption: "Bench · loom-wrapped harness",
    alt: "Loom-wrapped custom remote start harness clamped on the bench at Kachemak Auto Specialties in Homer, AK",
    objectPosition: "50% 36%",
  },
  {
    id: "harness-in-cab",
    category: "arctic-start",
    src: photos.harnessInCab,
    caption: "Cab · finished harness",
    alt: "Finished loom-wrapped remote start harness with colored plugs in the truck footwell at Kachemak Auto Specialties in Homer, AK",
    objectPosition: "50% 55%",
  },
  {
    id: "cmx-blade-al",
    category: "arctic-start",
    src: photos.cmxBladeAlMounted,
    caption: "CM-X · BLADE AL mounted",
    alt: "Firstech CM-X with BLADE AL module installed under the dash at Kachemak Auto Specialties in Homer, AK",
    objectPosition: "50% 68%",
  },
  {
    id: "arctic-hood-decal",
    category: "arctic-start",
    src: photos.arcticStartHoodDecal,
    caption: "Hood · Arctic Start decal",
    alt: "Arctic Start decal and warning sticker under the hood at Kachemak Auto Specialties in Homer, AK",
    objectPosition: "50% 40%",
  },
  {
    id: "trifold-tonneau",
    category: "truck-accessories",
    src: photos.trifoldTonneau,
    caption: "Tri-fold tonneau covers",
    alt: "Stock photo of a tri-fold tonneau cover on a silver pickup, shown for truck accessories installed by Kachemak Auto Specialties in Homer, AK",
    objectPosition: "42% 48%",
  },
  {
    id: "hard-folding-tonneau",
    category: "truck-accessories",
    src: photos.hardFoldingTonneau,
    caption: "Hard-folding tonneau covers",
    alt: "Stock photo of a hard-folding tonneau cover on a black pickup, shown for truck accessories installed by Kachemak Auto Specialties in Homer, AK",
    objectPosition: "68% 42%",
  },
  {
    id: "bed-liner",
    category: "truck-accessories",
    src: photos.bedLiner,
    caption: "Bed liners",
    alt: "Stock photo of a drop-in bed liner in a pickup bed, shown for truck accessories installed by Kachemak Auto Specialties in Homer, AK",
  },
  {
    id: "step-bars",
    category: "truck-accessories",
    src: photos.stepBars,
    caption: "Step bars",
    alt: "Stock photo of step bars on a white pickup in snow, shown for truck accessories installed by Kachemak Auto Specialties in Homer, AK",
    objectPosition: "50% 58%",
  },
  {
    id: "mud-flaps",
    category: "truck-accessories",
    src: photos.mudFlaps,
    caption: "Mud flaps",
    alt: "Stock photo of a rear mud flap on a gray pickup, shown for truck accessories installed by Kachemak Auto Specialties in Homer, AK",
    objectPosition: "40% 48%",
  },
  {
    id: "truck-rack",
    category: "truck-accessories",
    src: photos.truckRack,
    caption: "Truck racks",
    alt: "Stock photo of a bed rack on a gray pickup, shown for truck accessories installed by Kachemak Auto Specialties in Homer, AK",
    objectPosition: "50% 74%",
  },
  {
    id: "running-boards",
    category: "truck-accessories",
    src: photos.runningBoards,
    caption: "Running boards",
    alt: "Stock photo of running boards on a silver pickup, shown for truck accessories installed by Kachemak Auto Specialties in Homer, AK",
    objectPosition: "48% 62%",
  },
];

export const homeGallery = [
  galleryItems[0],
  galleryItems[1],
  galleryItems[2],
];

export function serviceBySlug(slug: string | null): Service | undefined {
  if (!slug) return undefined;
  return services.find((service) => service.slug === slug);
}
