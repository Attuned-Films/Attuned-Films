/**
 * CLIENT / BRAND LOGOS ("Trusted by" strip on the homepage)
 *
 * Files live in /public/images/logos/.
 * Logos should be BLACK on a WHITE or transparent background. The site
 * inverts them automatically so they show up white on the dark theme.
 *
 * To add a logo: drop the file in /public/images/logos/ and add a line below.
 * To remove one: delete its line. Order here = order on the page.
 */
export type Logo = {
  name: string; // brand name (used as alt text, so keep it accurate)
  file: string; // filename inside /public/images/logos/
};

export const logos: Logo[] = [
  { name: "ACCIONA", file: "acciona.png" },
  { name: "TCS Sydney Marathon", file: "tcs-sydney-marathon.png" },
  { name: "Armani Exchange", file: "armani-exchange.jpg" },
  { name: "Fatboy Bikes", file: "fatboy.jpg" },
  { name: "The Plastic Country", file: "the-plastic-country.png" },
  { name: "Bolero", file: "bolero.png" },
  { name: "Ride To Give", file: "ride-to-give.png" },
  { name: "FDC", file: "fdc.png" },
  { name: "Harbour 10km", file: "harbour-10km.png" },
  { name: "Clutch", file: "clutch.png" },
  { name: "URBNSURF", file: "urbn-surf.png" },
  { name: "Surfers for Climate", file: "surfers-for-climate.png" },
  { name: "Blue Minds", file: "blue-minds.png" },
  { name: "Rhythm", file: "rhythm.png" },
  { name: "Wearn", file: "wearn.png" },
  { name: "The Mirabel Foundation", file: "mirabel-foundation.jpg" },
  { name: "Local & Yonder", file: "local-and-yonder.png" },
  { name: "The Good Human Factory", file: "good-human-factory.png" },
  { name: "Kate Lawrence Interiors", file: "kate-lawrence-interiors.png" },
  { name: "The Kitchen", file: "the-kitchen.jpg" },
  { name: "Sleep Ins", file: "sleep-ins.png" },
  { name: "Transit", file: "transit.jpg" },
  { name: "Strava Sharks", file: "strava-sharks.jpg" },
  { name: "Wilson Visuals", file: "wilson-visuals.png" },
];
