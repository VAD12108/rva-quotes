export type PhotoCredit = {
  id: string;
  file: string;
  alt: string;
  width: number;
  height: number;
  title: string;
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
  changes: string;
};

export const photos: Record<string, PhotoCredit> = {
  home: {
    id: "home",
    file: "home",
    alt: "Richmond, Virginia skyline seen from Jefferson Park in Church Hill",
    width: 1400,
    height: 816,
    title: "Richmond, Virginia from Jefferson Park",
    author: "Sean Dudley",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Richmond,_Virginia_from_Jefferson_Park.jpg",
    changes: "Resized and compressed for the web.",
  },
  water: {
    id: "water",
    file: "water",
    alt: "Falls of the James River with the downtown Richmond skyline",
    width: 1400,
    height: 1050,
    title: "Falls of the James, Downtown Richmond, Virginia, 2008",
    author: "Morgan Riley",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Falls_of_the_James,_Downtown_Richmond,_Virginia,_2008.JPG",
    changes: "Resized and compressed for the web.",
  },
  roofing: {
    id: "roofing",
    file: "roofing",
    alt: "Row houses and pitched roofs in Richmond’s Fan District",
    width: 1400,
    height: 1050,
    title: "FanDistrict-Richmond-VA",
    author: "Nisansapsali",
    license: "Public domain",
    licenseUrl: "https://commons.wikimedia.org/wiki/File:FanDistrict-Richmond-VA.JPG",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:FanDistrict-Richmond-VA.JPG",
    changes: "Resized and compressed for the web.",
  },
  foundation: {
    id: "foundation",
    file: "foundation",
    alt: "Houses with raised foundations and front steps in Church Hill, Richmond",
    width: 1400,
    height: 808,
    title: "Church hill north",
    author: "Crazyale",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Church_hill_north.jpg",
    changes: "Resized and compressed for the web.",
  },
  gutters: {
    id: "gutters",
    file: "gutters",
    alt: "Brick houses and rooflines on Grove Avenue in Richmond’s Fan District",
    width: 1400,
    height: 1050,
    title: "2101 Grove Avenue, Richmond Virginia (February 19, 2025)",
    author: "Sean Dudley",
    license: "Public domain",
    licenseUrl: "https://commons.wikimedia.org/wiki/File:2101_Grove_Avenue,_Richmond_Virginia_(February_19,_2025).jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:2101_Grove_Avenue,_Richmond_Virginia_(February_19,_2025).jpg",
    changes: "Resized and compressed for the web.",
  },
  cleaning: {
    id: "cleaning",
    file: "cleaning",
    alt: "Carytown streetscape on West Cary Street in Richmond, Virginia",
    width: 1400,
    height: 1050,
    title: "Carytown VA",
    author: "Mojo Hand",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Carytown_VA.jpg",
    changes: "Resized and compressed for the web.",
  },
  monument: {
    id: "monument",
    file: "monument",
    alt: "Brick houses and a sidewalk on Monument Avenue in Richmond",
    width: 1400,
    height: 1866,
    title: "Houses and sidewalk, Monument Avenue",
    author: "Ser Amantio di Nicolao",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Houses_and_sidewalk,_Monument_Avenue.jpg",
    changes: "Resized and compressed for the web.",
  },
};

export const nichePhoto: Record<string, string> = {
  "water-damage": "water",
  roofing: "roofing",
  foundation: "foundation",
  gutters: "gutters",
  "home-cleaning": "cleaning",
  homeowners: "monument",
  auto: "cleaning",
  "home-auto": "home",
  landlord: "foundation",
  condo: "gutters",
  renters: "roofing",
  "prep-check": "monument",
};
