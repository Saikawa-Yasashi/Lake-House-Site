export type AreaCategory =
  | 'lake-access'
  | 'boat-launch'
  | 'lake'
  | 'preserve'
  | 'dining'
  | 'recreation'
  | 'skiing'
  | 'snowmobile'
  | 'trails'
  | 'food'
  | 'town'
  | 'city';

export type FilterGroup = 'outdoors' | 'activities' | 'dining' | 'shopping';

export interface AreaPin {
  id: string;
  name: string;
  category: AreaCategory;
  filterGroup: FilterGroup;
  lat: number;
  lng: number;
  caption: string;
  distance?: string;
  travelTime?: string;
  photos: string[];
  url?: string;
  isProperty?: boolean;
  sidebarOrder?: number;
}


export const categoryLabels: Record<AreaCategory, string> = {
  'lake-access': 'Lake Access',
  'boat-launch': 'Boat Launch',
  lake: 'Lake',
  preserve: 'Nature Preserve',
  dining: 'Local Spot',
  recreation: 'Recreation',
  skiing: 'Skiing',
  snowmobile: 'Snowmobile',
  trails: 'Trails',
  food: 'Food & Markets',
  town: 'Town',
  city: 'City',
};

export const categoryColors: Record<AreaCategory, string> = {
  'lake-access': '#7EC8E3',
  'boat-launch': '#4A8C5C',
  lake: '#7EC8E3',
  preserve: '#2D5A3D',
  dining: '#F4A261',
  recreation: '#4A8C5C',
  skiing: '#C1666B',
  snowmobile: '#6B4F3A',
  trails: '#4A8C5C',
  food: '#F4A261',
  town: '#6B4F3A',
  city: '#8B7BA8',
};

/** Island View Lane — Eagle Springs Lake area */
export const mapCenter = { lat: 42.868, lng: -88.478, zoom: 11 };

export const propertyPin = {
  lat: 42.868,
  lng: -88.478,
  label: 'Island View Lane',
};

export const areaIntro = {
  title: 'Explore the Area',
  body: `One of the best parts of Island View Lane is not obvious from a standard real estate listing. The home sits within a four-season outdoor recreation corridor near Eagle Springs Lake, Lulu Lake, Lulu Lake Nature Preserve, Kettle Moraine trails, snowmobile routes, skiing, paddling, boating, and local gathering spots.

Use the interactive map below to explore what is nearby and how the property connects to the surrounding lake and recreation lifestyle.`,
};

export const areaPins: AreaPin[] = [
  {
    id: 'island-view-lane',
    name: 'Island View Lane',
    category: 'lake-access',
    filterGroup: 'outdoors',
    lat: 42.868,
    lng: -88.478,
    caption:
      'Your home base — a quiet private-road retreat with lake access, wooded privacy, and four-season recreation.',
    travelTime: 'You are here',
    photos: ['/images/adventures/lake.svg'],
    isProperty: true,
    sidebarOrder: 0,
  },
  {
    id: 'boat-launch',
    name: 'Public Boat Launch',
    category: 'boat-launch',
    filterGroup: 'activities',
    lat: 42.881,
    lng: -88.469,
    caption:
      'Located just minutes away for easy lake access. A major convenience for buyers who want boating access without lakefront costs.',
    distance: 'Minutes away',
    travelTime: '2 min',
    photos: ['/images/adventures/boat.svg'],
    sidebarOrder: 1,
  },
  {
    id: 'eagle-springs-lake',
    name: 'Eagle Springs Lake — Private & Private Easement Access',
    category: 'lake',
    filterGroup: 'outdoors',
    lat: 42.8797,
    lng: -88.4728,
    caption:
      'Peaceful lake living with private access and easement for boating, fishing, kayaking, paddleboarding, swimming, and relaxing by the water.',
    distance: 'Minutes away',
    travelTime: '3 min',
    photos: ['/images/adventures/lake.svg'],
    sidebarOrder: 2,
  },
  {
    id: 'eagle-springs-golf',
    name: 'Eagle Springs Golf',
    category: 'recreation',
    filterGroup: 'activities',
    lat: 42.881,
    lng: -88.488,
    caption:
      'Historic nine-hole course on the western shore of Eagle Springs Lake — Wisconsin\'s oldest golf course, ranked among the world\'s best 9-hole layouts.',
    distance: 'Minutes away',
    travelTime: '5 min',
    photos: ['/images/adventures/hike.svg'],
    url: 'https://www.eaglespringsgolfresort.com/',
    sidebarOrder: 3,
  },
  {
    id: 'mukwonago',
    name: 'Mukwonago',
    category: 'town',
    filterGroup: 'shopping',
    lat: 42.8667,
    lng: -88.3333,
    caption:
      'Charming lake-country town with shops, dining, services, and community events — your everyday hub.',
    travelTime: '10 min',
    photos: ['/images/adventures/food.svg'],
    sidebarOrder: 4,
  },
  {
    id: 'mukwonago-park',
    name: 'Mukwonago Park',
    category: 'recreation',
    filterGroup: 'activities',
    lat: 42.858,
    lng: -88.345,
    caption:
      'Local park with trails, sports fields, and family-friendly outdoor space.',
    travelTime: '12 min',
    photos: ['/images/adventures/hike.svg'],
    sidebarOrder: 5,
  },
  {
    id: 'lulu-lake',
    name: 'Lulu Lake',
    category: 'lake',
    filterGroup: 'outdoors',
    lat: 42.8328,
    lng: -88.4667,
    caption:
      'A beautiful kettle lake nearby — paddling, quiet mornings on the water, and scenic shoreline exploration.',
    distance: 'Short drive',
    travelTime: '15 min',
    photos: ['/images/adventures/lake.svg'],
    sidebarOrder: 6,
  },
  {
    id: 'lulu-preserve',
    name: 'Lulu Lake Nature Preserve',
    category: 'preserve',
    filterGroup: 'outdoors',
    lat: 42.834,
    lng: -88.468,
    caption:
      'Nearby preserve trails offer hiking, birding, quiet walks, and access to one of the area\'s most beautiful natural landscapes.',
    distance: 'Short drive',
    travelTime: '15 min',
    photos: ['/images/adventures/hike.svg'],
    url: 'https://www.nature.org/en-us/get-involved/how-to-help/places-we-protect/lulu-lake/',
    sidebarOrder: 7,
  },
  {
    id: 'kettle-moraine',
    name: 'Kettle Moraine State Forest',
    category: 'recreation',
    filterGroup: 'outdoors',
    lat: 42.85,
    lng: -88.45,
    caption:
      'Southern Kettle Moraine — hiking, biking, scenic drives, and year-round outdoor recreation.',
    distance: 'Nearby',
    travelTime: '15 min',
    photos: ['/images/adventures/hike.svg'],
    url: 'https://dnr.wisconsin.gov/topic/parks/kms',
    sidebarOrder: 8,
  },
  {
    id: 'old-world-wisconsin',
    name: 'Old World Wisconsin',
    category: 'recreation',
    filterGroup: 'activities',
    lat: 42.852,
    lng: -88.405,
    caption:
      'Living history museum with historic farms, trails, and seasonal events — a regional cultural destination.',
    travelTime: '18 min',
    photos: ['/images/adventures/hike.svg'],
    url: 'https://wisconsinhistory.org/visit/old-world-wisconsin',
    sidebarOrder: 9,
  },
  {
    id: 'alpine-valley',
    name: 'Alpine Valley',
    category: 'skiing',
    filterGroup: 'activities',
    lat: 42.7917,
    lng: -88.4033,
    caption:
      'Downhill skiing and winter recreation — a regional favorite for snow sports within reasonable driving distance.',
    distance: '~20 min',
    travelTime: '17 min',
    photos: ['/images/adventures/ski.svg'],
    url: 'https://www.alpinevalleyresort.com/',
    sidebarOrder: 10,
  },
  {
    id: 'lapham-peak',
    name: 'Lapham Peak',
    category: 'recreation',
    filterGroup: 'activities',
    lat: 43.033,
    lng: -88.402,
    caption:
      'Kettle Moraine highlight with hiking, cross-country skiing, tower views, and year-round trails.',
    travelTime: '20 min',
    photos: ['/images/adventures/xc-ski.svg'],
    url: 'https://dnr.wisconsin.gov/topic/parks/laphampeak',
    sidebarOrder: 11,
  },
  {
    id: 'mcmiller',
    name: 'McMiller Sports Center',
    category: 'trails',
    filterGroup: 'activities',
    lat: 42.82,
    lng: -88.52,
    caption:
      'Outdoor sports center with shooting, hiking, archery, and recreation facilities — a regional destination for active lifestyles.',
    travelTime: '10 min',
    photos: ['/images/adventures/bike.svg'],
    sidebarOrder: 12,
  },
  {
    id: 'john-muir-emma-carlin',
    name: 'John Muir / Emma Carlin Trails',
    category: 'trails',
    filterGroup: 'activities',
    lat: 42.75,
    lng: -88.55,
    caption:
      'World-class mountain biking and hiking in the Southern Kettle Moraine — John Muir and Emma Carlin trail systems.',
    distance: 'Regional',
    travelTime: '25 min',
    photos: ['/images/adventures/bike.svg'],
    sidebarOrder: 13,
  },
  {
    id: 'lions-den-gorge',
    name: "Lion's Den Gorge",
    category: 'preserve',
    filterGroup: 'outdoors',
    lat: 43.455,
    lng: -87.865,
    caption:
      'Dramatic Lake Michigan gorge and bluff trails — one of the region\'s most scenic hiking destinations.',
    travelTime: '50 min',
    photos: ['/images/adventures/hike.svg'],
    sidebarOrder: 14,
  },
  {
    id: 'snowmobile',
    name: 'Snowmobile Access',
    category: 'snowmobile',
    filterGroup: 'outdoors',
    lat: 42.862,
    lng: -88.465,
    caption:
      'Connected snowmobile routes for winter exploration — a major draw for four-season outdoor enthusiasts.',
    distance: 'Nearby',
    travelTime: '5 min',
    photos: ['/images/adventures/snowmobile.svg'],
    sidebarOrder: 15,
  },
  {
    id: 'milwaukee',
    name: 'MKE — Milwaukee Airport',
    category: 'city',
    filterGroup: 'shopping',
    lat: 42.9472,
    lng: -87.8966,
    caption:
      'Milwaukee Mitchell International Airport — convenient regional air travel about 38 minutes away.',
    travelTime: '38 min',
    photos: ['/images/adventures/dining.svg'],
    url: 'https://www.mitchellairport.com/',
    sidebarOrder: 16,
  },
  {
    id: 'madison',
    name: 'Madison',
    category: 'city',
    filterGroup: 'shopping',
    lat: 43.0731,
    lng: -89.4012,
    caption:
      'State capital on the isthmus — lakes, dining, university energy, and a vibrant downtown.',
    travelTime: '60 min',
    photos: ['/images/adventures/dining.svg'],
    sidebarOrder: 19,
  },
];

/** Sidebar list sorted by sidebarOrder */
export const sidebarPins = [...areaPins].sort(
  (a, b) => (a.sidebarOrder ?? 99) - (b.sidebarOrder ?? 99),
);
