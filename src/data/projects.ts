/**
 * ============================================================================
 *  PROJECTS / CASE STUDIES
 * ============================================================================
 *
 *  Every project on /work and every page at /work/[slug] comes from this file.
 *
 *  ADD A PROJECT (about 5 minutes):
 *    1. Make a folder:  /public/images/projects/<your-slug>/
 *       Put in it:      cover.jpg  (used on /work hover + social share image)
 *                       01.jpg, 02.jpg ... (gallery stills, any filenames work)
 *    2. Copy the `_template` block below, paste it into the `projects` list
 *       where you want it to appear (order in the list = order on /work).
 *    3. Fill in the fields. Delete any optional field you don't need and that
 *       section simply won't show on the page.
 *    4. Save. Run `npm run dev` to preview, then push to deploy.
 *
 *  YOUTUBE IDS: the 11 characters after "watch?v=" in a YouTube link.
 *    https://www.youtube.com/watch?v=dh96uYElOKA  ->  "dh96uYElOKA"
 *
 *  Search tips: search this file for "slug:" to jump between projects,
 *  or for "TODO" to find things that still need checking.
 * ============================================================================
 */

export type Vertical = "adventure" | "lifestyle" | "impact";

export const verticals: Record<Vertical, { title: string; blurb: string }> = {
  adventure: {
    title: "Adventure / Outdoor Documentary",
    blurb: "Surf, water and the outdoors. Stories filmed on location, often in hard conditions.",
  },
  lifestyle: {
    title: "Lifestyle Brands",
    blurb: "Campaigns, social assets and info series for brands that want to look like themselves.",
  },
  impact: {
    title: "Impact Films",
    blurb: "Documentaries and recaps for charities and causes, made to move people to act.",
  },
};

export type Video = {
  youtubeId: string;
  title: string;
  /** ISO date the video went up on YouTube, e.g. "2026-10-27". Optional; improves search listings. */
  uploadDate?: string;
  /** Length in ISO 8601 format, e.g. "PT8M26S" = 8 min 26 sec. Optional. */
  duration?: string;
  /** Set to true for vertical (9:16) videos so the player is the right shape. */
  vertical?: boolean;
};

export type Project = {
  slug: string; // URL: /work/<slug>. Lowercase, hyphens only. Don't change after launch.
  title: string; // Big title on /work and on the project page
  client: string;
  projectName: string; // e.g. "Turbine Made Campaign 2026"
  year: number;
  type: string; // e.g. "Short Film", "Commercial", "Feature Documentary"
  verticals: Vertical[];
  summary: string; // 1-2 sentences. Used for search snippets and cards.
  featured?: boolean; // show on the homepage
  award?: string; // badge on the project page and homepage

  heroVideo?: Video; // main video at the top of the page
  synopsis?: string[]; // paragraphs
  scope?: string[]; // paragraphs: what we were asked to do
  deliverables?: string[]; // bullet list
  timeline?: { label: string; value: string }[];
  credits?: { role: string; name: string }[];
  approach?: string[]; // gear / approach notes, paragraphs or short lines
  moreVideos?: Video[]; // extra videos further down the page
  gallery?: string[]; // filenames inside /public/images/projects/<slug>/
  links?: { label: string; href: string }[];
};

/* ----------------------------------------------------------------------------
 *  _template: copy everything between the curly braces { ... } into the
 *  projects list below. This one is never shown on the site.
 * ------------------------------------------------------------------------- */
export const _template: Project = {
  slug: "new-project-slug",
  title: "Project Title",
  client: "Client Name",
  projectName: "Campaign or film name",
  year: 2026,
  type: "Commercial",
  verticals: ["lifestyle"], // any of: "adventure", "lifestyle", "impact"
  summary: "One or two sentences about the project, used in Google results.",
  featured: false,
  // award: "Best Experimental Film, Byron Bay International Film Festival 2026",
  heroVideo: { youtubeId: "XXXXXXXXXXX", title: "Video title" },
  synopsis: ["First paragraph.", "Second paragraph."],
  scope: ["What the client asked for."],
  deliverables: ["1 x 30s campaign film (16:9)", "3 x 15s social cuts (9:16)"],
  timeline: [
    { label: "Filming", value: "Month, Year" },
    { label: "Editing", value: "Month, Year" },
  ],
  credits: [{ role: "Director of Photography", name: "Declan Harding" }],
  approach: ["Camera / lenses / lighting notes, or how you approached the shoot."],
  moreVideos: [{ youtubeId: "XXXXXXXXXXX", title: "Cut-down" }],
  gallery: ["01.jpg", "02.jpg", "03.jpg"],
  links: [{ label: "Client website", href: "https://example.com" }],
};

/* ----------------------------------------------------------------------------
 *  LIVE PROJECTS (order here = order on /work)
 * ------------------------------------------------------------------------- */
export const projects: Project[] = [
  {
    slug: "chaortic",
    title: "Chaortic",
    client: "Attuned Films (original)",
    projectName: "Chaortic ~ An Experimental Short Film",
    year: 2026,
    type: "Short Film",
    verticals: ["adventure"],
    featured: true,
    award: "Best Experimental Film, Byron Bay International Film Festival 2026",
    summary:
      "An award-winning underground surf film shot in Sydney and Nias. Winner of Best Experimental Film at the Byron Bay International Film Festival 2026.",
    heroVideo: {
      youtubeId: "dh96uYElOKA",
      title: "Chaortic ~ An Experimental Short Film",
      uploadDate: "2026-10-27",
      duration: "PT8M26S",
    },
    synopsis: [
      "Chaortic is an experimental surf film exploring the knife's edge between chaos and order. Following an unknown protagonist, viewers are immersed in a world of dualities, always flowing from one to another, never static.",
      "Chaos vs Order. Masculine vs Feminine. Light vs Dark.",
    ],
    scope: [
      "Filming took place in Sydney, Australia and Nias, West Sumatra.",
      "With a run time of 8 minutes, the film screened locally in 2026 at Cronulla, Sydney and at the Byron Bay Film Festival.",
    ],
    timeline: [
      { label: "Filming", value: "August → November 2025" },
      { label: "Editing", value: "November 2025 → January 2026" },
      { label: "Sydney Premiere", value: "March 2026" },
      { label: "Byron Bay Film Festival", value: "October 2026" },
    ],
    // TODO(Declan): confirm credits and add any other crew
    credits: [{ role: "Director / Director of Photography", name: "Declan Harding" }],
    moreVideos: [
      {
        youtubeId: "c9rEPBUmKW8",
        title: "Chaortic ~ Official Trailer 2026",
        uploadDate: "2026-11-30",
        duration: "PT25S",
      },
    ],
    gallery: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg", "09.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg", "14.jpg"],
  },
  {
    slug: "the-plastic-country",
    title: "The Plastic Country",
    client: "The Plastic Country",
    projectName: "Feature Length Documentary",
    year: 2026,
    type: "Feature Documentary",
    verticals: ["impact", "adventure"],
    featured: true,
    summary:
      "A feature documentary exposing Australia's hidden relationship with plastic. Cinematography, photography, audio and the master edit by Attuned Films. Screened at 94 venues across Australia.",
    heroVideo: {
      youtubeId: "H0TKucObwLE",
      title: "The Plastic Country ~ Official Trailer 4K",
      uploadDate: "2026-10-25",
      duration: "PT52S",
    },
    synopsis: [
      "THE PLASTIC COUNTRY is an urgent documentary exposing Australia's hidden relationship with plastic and the growing consequences for our health, wildlife and environment.",
      "The film travels from remote beaches covered in plastic to supermarket aisles, city waterways, wildlife hospitals and the halls of Parliament. It reveals a crisis hiding in plain sight and asks a critical question: can Australia turn the tide on plastic?",
    ],
    scope: [
      "We covered the majority of the production, from on-location cinematography, photography and audio to building the master edit from scratch.",
      "The final product is a full feature-length film with a run time of 1 hour 8 minutes. Since the global premiere it has screened at 94 venues across Australia.",
    ],
    timeline: [
      { label: "Filming", value: "August 2024 → July 2026" },
      { label: "Editing", value: "March 2025 → July 2026" },
      { label: "Sydney Premiere", value: "July 2026" },
    ],
    credits: [{ role: "Cinematography, Photography, Audio & Editing", name: "Declan Harding" }],
    moreVideos: [
      {
        youtubeId: "AU5e90uGo5A",
        title: "THE PLASTIC COUNTRY | Full Documentary",
        uploadDate: "2026-09-12",
        duration: "PT1H8M6S",
      },
    ],
    gallery: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg", "09.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg", "14.jpg"],
    links: [{ label: "theplasticcountry.com", href: "https://www.theplasticcountry.com/" }],
  },
  {
    slug: "fatboy",
    title: "Fatboy",
    client: "Fatboy Bikes",
    projectName: "Commercial Campaigns, Tutorials, Event Coverage",
    year: 2026,
    type: "Commercial",
    verticals: ["lifestyle"],
    featured: true,
    summary:
      "Since 2024 we've worked with Fatboy Bikes on WSL broadcast commercials, bike assembly tutorials and event coverage.",
    heroVideo: { youtubeId: "FdKo5J1EvxY", title: "Fatboy Bikes ~ Harlem" },
    scope: [
      "Since 2024, we have worked closely with Fatboy Bikes to help elevate their online visual brand.",
      "Commercial campaign: highly energetic 15-second video assets for the brand's commercial use during the 2026 WSL Australian Tour, screened live on broadcast worldwide.",
      "Tutorials: three rounds of information-rich videos for the brand's users to watch on YouTube.",
      "Event coverage: Kipp Caddy's 'Desensitised' surf film premiere, Ritual Visions 'Ritualistic Tendencies' and the full live set performed by the Terrys.",
    ],
    deliverables: ["WSL broadcast commercials (15s)", "Bike assembly tutorials", "Event coverage"],
    credits: [{ role: "Cinematography & Editing", name: "Declan Harding" }],
    moreVideos: [
      { youtubeId: "tpPgFVlBk70", title: "Fatboy Bikes ~ Scrambler" },
      { youtubeId: "ZTTSx7i34u8", title: "Fatboy Bikes ~ Tutorials" },
      { youtubeId: "d5cjSOzI7HE", title: "Kipp Caddy . Fatboy . Ripcurl Film Launch" },
      { youtubeId: "Is33IiwqTvs", title: "The Terrys Live at Fatboy Bikes Warehouse" },
    ],
    gallery: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg", "09.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg", "14.jpg"],
  },
  {
    slug: "acciona",
    title: "Acciona",
    client: "ACCIONA Energía",
    projectName: "Turbine Made Campaign 2026",
    year: 2026,
    type: "Campaign & Short Documentary",
    verticals: ["impact", "lifestyle", "adventure"],
    featured: true,
    summary:
      "Three films for ACCIONA Energía's Turbine Made initiative: surfboard fins made from 100% recycled wind turbine blades.",
    heroVideo: { youtubeId: "AVMadG-UdCw", title: "These Fins Are Turbine Made | ACCIONA × Bolero Surf" },
    synopsis: [
      "We were tasked to capture and document the Turbine Made initiative by ACCIONA Energía, which repurposes decommissioned wind turbine blades. The core item for the campaign: 100% recycled turbine blade surfboard fins.",
    ],
    scope: ["We were commissioned to produce 3 films for this project."],
    deliverables: [
      "The Launch Campaign: 30-second campaign video for wide-spread marketing use",
      "Built Different: 3-minute deep dive into fin shaper Banjo Hunt's story and process",
      "Battle Tested: 12-minute short documentary following pro surfer Darcy Crump at the 2026 Australian Boardriders Battle",
    ],
    timeline: [
      { label: "Filming", value: "February 2026, 10 days across 3 weeks" },
      { label: "Editing", value: "March 2026" },
    ],
    credits: [{ role: "Production, Cinematography & Editing", name: "Attuned Films" }],
    moreVideos: [
      { youtubeId: "xFOZwHOAQao", title: "Battle Tested ~ Turbine Made Fins. Featuring Darcy Crump" },
      { youtubeId: "rdlmB-HOysI", title: "Australian Made Surf Fins built from Retired Turbine Blades" },
    ],
    gallery: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg", "09.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg", "14.jpg"],
  },
  {
    slug: "sydney-marathon",
    title: "Pont 3 / Sydney Marathon",
    client: "TCS Sydney Marathon (via Pont 3)",
    projectName: "Commercial Campaigns, Event Coverage & Info Series",
    year: 2026,
    type: "Commercial",
    verticals: ["lifestyle"],
    summary:
      "From 2024 to 2026, campaign, event and information content for the TCS Sydney Marathon with Pont 3, including the official ASICS training range.",
    heroVideo: {
      youtubeId: "CXv00mXQpxQ",
      title: "SHOP THE DROP: Official ASICS x TCS Sydney Marathon 2026 Training Range",
    },
    scope: [
      "From 2024 → 2026, we have worked closely with Pont 3 at TCS Sydney Marathon to create a variety of content.",
    ],
    deliverables: [
      "Sydney Marathon Event Day: finish line coverage (VNR)",
      "Apparel running commercial: official ASICS x TCS Sydney Marathon range",
      "The Event Info Series (2024–26)",
      "Information-rich content: GO IT Challenge",
    ],
    moreVideos: [
      { youtubeId: "qcG8hdxuZ-g", title: "TCS Sydney Marathon ~ GO IT CHALLENGE" },
      { youtubeId: "EhGVF8mGNao", title: "TCS Sydney Marathon ~ Event Info Series 2026" },
      { youtubeId: "9dgq_fVKbIE", title: "TCS Sydney Marathon ~ Event Info Series 2025 1/4" },
      { youtubeId: "x1mTRBZFo18", title: "TCS Sydney Marathon ~ Event Info Series 2024 1/4" },
    ],
    gallery: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg", "09.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg", "14.jpg"],
  },
  {
    slug: "bolero-jimmy-surfboards",
    title: "Bolero / Jimmy Surfboards",
    client: "Bolero / Jimmy Surfboards",
    projectName: "Team Rider: Cameron Staunton",
    year: 2026,
    type: "Social Content",
    verticals: ["lifestyle", "adventure"],
    summary:
      "Cinematography and editing capturing team rider Cameron Staunton on a Jimmy Surfboards custom with a Bolero fin.",
    heroVideo: {
      youtubeId: "KiGw9qEjPcQ",
      title: "Cameron Staunton - Team Rider . Jimmy Surfboards and Bolero Fins",
    },
    scope: [
      "Cinematography and editing. Capturing Cameron in his element, surfing with style on a Jimmy Surfboards custom with a Bolero fin.",
    ],
    deliverables: ["Video asset: 1 min, 16:9 and 9:16", "Usage: social media"],
    gallery: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg", "09.jpg", "10.jpg"],
  },
  {
    slug: "clutch-glue",
    title: "Clutch Glue",
    client: "Clutch Glue",
    projectName: "How-To Video 2026",
    year: 2026,
    type: "Brand Content",
    verticals: ["lifestyle"],
    summary:
      "A how-to video capturing Clutch Glue's brand aesthetic while explaining the product's many uses.",
    heroVideo: { youtubeId: "fMAeJi18mkg", title: "Clutch Glue ~ How-To-Video" },
    scope: [
      "Cinematography and editing. Tasked to capture the aesthetic of Clutch Glue's brand identity while clearly explaining the many different applications and uses for their product.",
    ],
    deliverables: ["Video asset: 1–2 min, 16:9 and 9:16", "Usage: website banner, social media"],
    gallery: ["01.jpg", "02.jpg", "03.jpg", "04.jpg"],
  },
  {
    slug: "wicked-global-premiere",
    title: "Wicked Global Premiere",
    client: "Wicked",
    projectName: "Australian Premiere",
    year: 2024,
    type: "Event Coverage",
    verticals: ["lifestyle"],
    summary:
      "Red carpet highlights from the Australian premiere of Wicked, starring Cynthia Erivo, Ariana Grande, Jeff Goldblum and Jonathan Bailey.",
    heroVideo: { youtubeId: "36Ekg8bTXoI", title: "Wicked Premiere Australia Sydney" },
    scope: [
      "Australian premiere of the Hollywood blockbuster Wicked, starring Cynthia Erivo, Ariana Grande, Jeff Goldblum and Jonathan Bailey.",
      "We were engaged to capture event highlights from the red carpet premiere, with a focus on the A-list celebrity presence.",
    ],
    deliverables: ["Raw footage delivered to the production team", "Usage: social media"],
    gallery: ["01.jpg", "02.jpg"],
  },
  {
    slug: "apoma-rings",
    title: "Apoma Rings",
    client: "Apoma Rings",
    projectName: "Craftsmanship ~ The Ring",
    year: 2026,
    type: "Brand Content",
    verticals: ["lifestyle"],
    summary: "A 9:16 film presenting Apoma Rings' ring-making process in the brand's own aesthetic.",
    heroVideo: { youtubeId: "AVv54fFpOww", title: "Apoma Rings ~ Signature Ring", vertical: true },
    scope: ["Aesthetically capture and present the ring-making process in a way that aligns with Apoma Rings' aesthetic."],
    deliverables: ["Video asset: 1:30 min, 9:16", "Usage: social media"],
    gallery: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg", "09.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg"],
  },
  {
    slug: "melrose-park",
    title: "Melrose Park / Sekisui",
    client: "Melrose Park / Sekisui House",
    projectName: "Lifestyle and Living Campaign",
    year: 2025,
    type: "Campaign",
    verticals: ["lifestyle"],
    summary:
      "Cinematography for the Melrose Park lifestyle and living campaign, produced by Frost Collective. Used on billboards and the website.",
    heroVideo: { youtubeId: "Q7twFwCEB64", title: "MELROSE PARK Awareness Campaign" },
    scope: [
      "Produced by Frost Collective, Attuned Films was commissioned to handle the cinematography alongside photographer @AlexandrenaParker.",
    ],
    deliverables: ["Campaign video for billboards and website presentation"],
    gallery: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg", "09.jpg"],
  },
  {
    slug: "harbour-10km",
    title: "Pont 3 / Harbour 10km",
    client: "Pont 3 / Harbour 10km",
    projectName: "Harbour 10km Brand Awareness Campaign",
    year: 2026,
    type: "Campaign",
    verticals: ["lifestyle"],
    summary:
      "Four highly stylised 20-second films establishing Harbour 10km's identity in the running scene.",
    heroVideo: { youtubeId: "OjnxFTIBb1I", title: "Harbour 10. Brand Awareness Campaign 1/4" },
    scope: [
      "The client wanted to establish their brand identity in the running scene. Taking inspiration from running brand aesthetics like Nike and Adidas, we leant hard into the grade and soundscape.",
    ],
    deliverables: ["4 x finished 20-second highly stylised video assets"],
    moreVideos: [
      { youtubeId: "gYxWkY7zl-I", title: "Harbour 10. Brand Awareness Campaign 2/4" },
      { youtubeId: "az3FfYEI_L8", title: "Harbour 10. Brand Awareness Campaign 3/4" },
      { youtubeId: "Mpg6Qk3se9U", title: "Harbour 10. Brand Awareness Campaign 4/4" },
    ],
    gallery: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg", "09.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg"],
  },
  {
    slug: "ride-to-give",
    title: "Ride To Give / FDC",
    client: "FDC ~ Ride To Give",
    projectName: "Ride To Give Charity Bike Ride",
    year: 2025,
    type: "Event Documentary",
    verticals: ["impact", "adventure"],
    featured: true,
    summary:
      "Each year we follow the Ride To Give pelotons 500 km across rural NSW over 3 days, delivering a documentary-style recap and full event photography.",
    heroVideo: { youtubeId: "RPrLx02Eqb4", title: "Ride To Give 2025 . Charity Event" },
    synopsis: [
      "The 2025 ride saw 62 riders cycle from Dubbo to Leeton, via Forbes and Temora, raising a record-breaking $561,436 for charity partners Boys to the Bush, BackTrack Youth Works and local community causes along the way.",
    ],
    scope: [
      "Each year we have the pleasure of working with the team at Ride To Give to follow their pelotons across rural NSW as they ride 500 km over 3 days to raise money for kids in the country.",
      "We cover the entire ride's photography and cinematography.",
    ],
    deliverables: ["Full event recap (documentary style, 6 min)", "Event photography (3 days)"],
    moreVideos: [
      { youtubeId: "lCnMcDg1vLA", title: "FDC Ride To Give ~ Backtrack" },
      { youtubeId: "i5HInRqxY6c", title: "Ride To Give 2024: Young → Canberra, $415,555 raised" },
      { youtubeId: "K6HwGVN50Ww", title: "Ride To Give 2023: Armidale loop, $534,000 raised" },
    ],
    gallery: ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg", "08.jpg", "09.jpg", "10.jpg", "11.jpg", "12.jpg", "13.jpg", "14.jpg"],
  },
];

/* Helpers used by the pages. You shouldn't need to edit below here. */
export const projectImage = (slug: string, file: string) => `/images/projects/${slug}/${file}`;
export const projectCover = (slug: string) => projectImage(slug, "cover.jpg");
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const featuredProjects = () => projects.filter((p) => p.featured);
export const projectsByVertical = (v: Vertical) => projects.filter((p) => p.verticals.includes(v));
