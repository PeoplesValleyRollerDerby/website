const base = import.meta.env.BASE_URL;

export const pages = {
  home: base,
  about: base + 'about-us/',
  join: base + 'join-us/',
  contact: base + 'contact-us/',
  support: base + 'support-us/',
};

export const navigation = [
  { label: 'Home', href: pages.home },
  { label: 'About Us', href: pages.about },
  { label: 'Join Us', href: pages.join },
  { label: 'Contact Us', href: pages.contact },
  { label: 'Support Us', href: pages.support },
];

export const site = {
  name: 'People’s Valley Roller Derby',
  email: 'pioneervalleyrollerderby@gmail.com',
  registration: 'https://wkf.ms/4qEo0cy',
  juniors: 'https://forms.gle/LYLrszQumVjAB697A',
  newsletter: 'https://pioneervalleyrollerderby.us15.list-manage.com/subscribe?u=fb015912b709437d6954ff779&id=41ae3420e1',
  gearFund: 'https://www.zeffy.com/en-US/donation-form/loaner-gear-fund',
  generalFund: 'https://www.zeffy.com/en-US/donation-form/250459c2-2e66-444f-af21-49dd3da48e2e',
  shop: 'https://www.zeffy.com/en-US/ticketing/pioneer-valley-roller-derby-merch',
  video: 'fP9tX-kCb7M',
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/PeoplesValleyRollerDerby/' },
    { label: 'Instagram', href: 'https://www.instagram.com/pioneervalleyrollerderby/' },
    { label: 'Twitter', href: 'https://twitter.com/pvrd' },
  ],
};

export const practices = [
  { city: 'Holyoke', day: 'Mondays', time: '6:30–8:30 PM' },
  { city: 'Greenfield', day: 'Thursdays', time: '7:30–9:30 PM' },
];
export const openPractice = 'Second Thursday of each month';
