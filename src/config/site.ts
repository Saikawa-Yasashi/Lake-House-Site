export const site = {
  name: 'W344S10664 Island View Lane',
  shortName: 'Island View Lane',
  headline: 'Lake Life Without Lakefront Taxes',
  tagline: 'A quiet private-road retreat with lake access, wooded privacy, and four-season recreation.',
  description:
    'Seller\'s guide to Island View Lane — explore the area, tour the home, understand lake access, and see why this Eagle Springs Lake retreat is a special opportunity.',
  address: 'W344S10664 Island View Lane',
  mlsUrl: 'https://www.zillow.com/homedetails/W344S10664-Island-View-Ln-Mukwonago-WI-53149/40635285_zpid/',
  realtorUrl: 'https://www.realtor.com/realestateandhomes-detail/W344S10664-Island-View-Ln_Mukwonago_WI_53149_M81321-61166',
  location: {
    city: 'Eagle',
    county: 'Waukesha County',
    state: 'WI',
    zip: '53149',
  },
  heroImage: '/images/hero.svg',
};

export const listingLinks = [
  { href: site.mlsUrl, label: 'Zillow' },
  { href: site.realtorUrl, label: 'Realtor.com' },
] as const;

export const navItems = [
  { href: '/', label: 'Welcome' },
  { href: '/explore-the-area', label: 'Explore the Area' },
  { href: '/tour-the-home', label: 'Tour the Home' },
  { href: '/lake-access', label: 'Lake Access Explained' },
  { href: '/homeowners-guide', label: "Homeowner's Guide" },
  { href: '/future-possibilities', label: 'Future Vision' },
] as const;
