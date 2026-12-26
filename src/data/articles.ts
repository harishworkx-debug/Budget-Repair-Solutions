export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ArticleLink {
  label: string;
  to: string;
}

export interface Article {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  primaryKeyword: string;
  category: 'Cooling' | 'Heating' | 'Maintenance' | 'Efficiency';
  readTime: string;
  publishedDate: string;
  excerpt: string;
  intro: string;
  sections: ArticleSection[];
  relatedLinks: ArticleLink[];
}

export const ARTICLES: Article[] = [
  {
    slug: 'why-is-my-ac-running-but-not-cooling',
    title: 'Why Is My AC Running But Not Cooling?',
    seoTitle: 'Why Is My AC Running But Not Cooling? | Budget Repair Solutions',
    seoDescription:
      'Air conditioner running but blowing warm air in Georgia? Learn the 5 most common causes—from capacitors to refrigerant leaks—and when to call a technician.',
    primaryKeyword: 'AC running but not cooling',
    category: 'Cooling',
    readTime: '4 min read',
    publishedDate: '2026-12-26',
    excerpt:
      'When your indoor blower fan runs continuously but vents blow lukewarm air, the outdoor condenser is failing to remove heat. Here is how to pinpoint the cause.',
    intro:
      'Few things are more frustrating during a 95°F Georgia afternoon than hearing your air conditioner run nonstop while the indoor temperature keeps climbing. When the blower runs but no cold air comes out, one of five mechanical or airflow issues is usually responsible.',
    sections: [
      {
        heading: '1. Failing Dual-Run Capacitor',
        paragraphs: [
          'The capacitor gives your outdoor compressor and condenser fan motor the electrical jolt needed to start and stay running. High summer heat degrades capacitors rapidly. If it fails, the indoor fan blows room-temperature air while the outdoor unit hums or stays silent.',
        ],
      },
      {
        heading: '2. Low Refrigerant Charge from a Leak',
        paragraphs: [
          'Air conditioners do not consume refrigerant—if levels are low, there is a leak in the evaporator coil, condenser, or copper line set. Low refrigerant reduces heat absorption and often causes ice to form on the indoor coil.',
        ],
      },
      {
        heading: '3. Restricted Airflow or Frozen Evaporator Coil',
        paragraphs: [
          'A clogged air filter or blocked return grille starves the evaporator coil of warm indoor air. Without airflow, condensation freezes on the coil, blocking air movement completely.',
        ],
        bullets: [
          'Turn the thermostat to OFF and set the fan to ON to thaw ice safely.',
          'Replace dirty 1-inch filters every 30 to 60 days during summer.',
          'Call a technician if ice returns after thawing.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'AC Repair in Lawrenceville, GA', to: '/ac-repair-lawrenceville-ga' },
      { label: 'Air Conditioning Services', to: '/air-conditioning-services' },
      { label: 'HVAC Maintenance & Tune-Ups', to: '/hvac-maintenance-lawrenceville-ga' },
    ],
  },
  {
    slug: '7-signs-your-air-conditioner-needs-repair',
    title: '7 Signs Your Air Conditioner Needs Professional Repair',
    seoTitle: '7 Signs Your Air Conditioner Needs Repair | Budget Repair Solutions',
    seoDescription:
      'Catch AC problems early before a total breakdown. Learn the 7 warning signs your air conditioner needs repair in Lawrenceville, GA.',
    primaryKeyword: 'Signs AC needs repair',
    category: 'Cooling',
    readTime: '4 min read',
    publishedDate: '2026-12-26',
    excerpt:
      'Air conditioners rarely fail without warning. Recognizing early mechanical symptoms helps you avoid emergency breakdowns and costly compressor damage.',
    intro:
      'Most sudden summer AC failures start as small, noticeable changes in sound, airflow, or energy usage. Addressing these warning signs early protects major components like the compressor and blower motor.',
    sections: [
      {
        heading: 'Warning Signs to Watch For',
        paragraphs: [
          'If you notice any of the following symptoms in your home, scheduling a diagnostic inspection can prevent a minor part failure from turning into a full system replacement:',
        ],
        bullets: [
          'Warm or room-temperature air blowing from supply registers',
          'Weak airflow in specific rooms or upstairs bedrooms',
          'Short-cycling (turning on and off every few minutes)',
          'Buzzing, clicking, grinding, or squealing noises',
          'Water pooling around the indoor air handler or drain pan',
          'Musty or electrical burning odors from vents',
          'Sudden spikes in summer electric bills without weather changes',
        ],
      },
    ],
    relatedLinks: [
      { label: 'AC Repair in Lawrenceville, GA', to: '/ac-repair-lawrenceville-ga' },
      { label: 'Contact Our HVAC Team', to: '/contact' },
    ],
  },
  {
    slug: 'how-often-should-you-service-your-hvac-system',
    title: 'How Often Should You Service Your HVAC System in Georgia?',
    seoTitle: 'How Often Should You Service Your HVAC System? | Budget Repair Solutions',
    seoDescription:
      'Learn the ideal HVAC maintenance schedule for Georgia homes, what a seasonal tune-up includes, and how it prevents summer breakdowns.',
    primaryKeyword: 'HVAC maintenance frequency',
    category: 'Maintenance',
    readTime: '3 min read',
    publishedDate: '2026-12-26',
    excerpt:
      'Georgia humidity and long cooling seasons put heavy strain on HVAC equipment. Twice-yearly maintenance keeps both cooling and heating reliable.',
    intro:
      'In Georgia, your HVAC system works hard for most of the year—fighting 90°F+ heat and 70%+ humidity in summer, then switching to heating during winter cold snaps. Servicing your system twice a year (spring and fall) is the industry standard for reliability.',
    sections: [
      {
        heading: 'Spring Cooling Tune-Up vs. Fall Heating Check',
        paragraphs: [
          'A spring AC tune-up focuses on condenser coil cleaning, capacitor microfarad testing, refrigerant subcooling/superheat checks, and condensate drain line clearing.',
          'A fall heating inspection verifies furnace ignitors, flame sensors, heat exchanger integrity, gas pressure, and heat pump defrost controls.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'HVAC Maintenance in Lawrenceville, GA', to: '/hvac-maintenance-lawrenceville-ga' },
      { label: 'Air Conditioning Services', to: '/air-conditioning-services' },
    ],
  },
  {
    slug: 'ac-repair-vs-ac-replacement',
    title: 'AC Repair vs. AC Replacement: What Should You Choose?',
    seoTitle: 'AC Repair vs. AC Replacement: Honest Guide | Budget Repair Solutions',
    seoDescription:
      'Not sure whether to repair or replace your air conditioner? Use this practical guide on system age, refrigerant type, and repair costs.',
    primaryKeyword: 'AC repair vs replacement',
    category: 'Cooling',
    readTime: '4 min read',
    publishedDate: '2026-12-26',
    excerpt:
      'A practical framework for deciding when a targeted repair makes sense versus when investing in a new high-efficiency AC system is smarter.',
    intro:
      'Homeowners often worry about being pushed into an expensive new AC unit when a simple repair would solve the problem. Understanding a few objective guidelines helps you make the right financial decision.',
    sections: [
      {
        heading: 'When Repair Makes Sense',
        paragraphs: [
          'If your system is under 10–12 years old and needs a standard component—such as a dual-run capacitor, contactor, blower motor, or condensate drain cleanout—repairing the unit is almost always the best value.',
        ],
      },
      {
        heading: 'When Replacement Is More Economical',
        paragraphs: [
          'Consider replacement if the unit is over 12–15 years old, still uses phased-out R-22 refrigerant, or has a failed compressor or major evaporator coil leak out of warranty.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'AC Installation in Lawrenceville, GA', to: '/air-conditioning-installation-lawrenceville-ga' },
      { label: 'AC Repair in Lawrenceville, GA', to: '/ac-repair-lawrenceville-ga' },
    ],
  },
  {
    slug: 'why-is-my-furnace-blowing-cold-air',
    title: 'Why Is My Furnace Blowing Cold Air? 6 Common Causes',
    seoTitle: 'Why Is My Furnace Blowing Cold Air? | Budget Repair Solutions',
    seoDescription:
      'Furnace blowing cold air in winter? Discover the 6 most common causes—from dirty flame sensors to thermostat settings—and how to fix them.',
    primaryKeyword: 'Furnace blowing cold air',
    category: 'Heating',
    readTime: '4 min read',
    publishedDate: '2026-12-26',
    excerpt:
      'If your furnace fan runs but pushes chilly air through the vents, a safety switch, ignition part, or thermostat setting may be interrupting heat.',
    intro:
      'When winter temperatures drop in Gwinnett County, a furnace blowing cold air is an urgent comfort issue. Before assuming the worst, check a few common causes.',
    sections: [
      {
        heading: 'Common Causes of Cold Air from a Furnace',
        paragraphs: [
          'Modern gas furnaces use built-in safety controls that shut off the burners while keeping the blower fan running to cool the heat exchanger:',
        ],
        bullets: [
          'Thermostat fan set to ON instead of AUTO (blows air between heating cycles)',
          'Dirty or oxidized flame sensor shutting off gas burners after 3 seconds',
          'Clogged air filter causing the furnace to overheat and trip the high-limit switch',
          'Failing hot surface ignitor unable to light the burners',
          'Blocked condensate drain on high-efficiency condensing furnaces',
          'Gas supply valve or pressure switch issue',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Furnace Repair in Lawrenceville, GA', to: '/furnace-repair-lawrenceville-ga' },
      { label: 'Heating Repair in Lawrenceville, GA', to: '/heating-repair-lawrenceville-ga' },
    ],
  },
  {
    slug: 'heat-pump-vs-gas-furnace-georgia',
    title: 'Heat Pump vs. Gas Furnace: Which Is Better for Georgia?',
    seoTitle: 'Heat Pump vs. Gas Furnace in Georgia | Budget Repair Solutions',
    seoDescription:
      'Comparing heat pumps and gas furnaces for Georgia homes. Learn about winter efficiency, operating costs, and dual-fuel options.',
    primaryKeyword: 'Heat pump vs furnace',
    category: 'Heating',
    readTime: '4 min read',
    publishedDate: '2026-12-26',
    excerpt:
      'Both heat pumps and gas furnaces perform well in Georgia’s mild-to-moderate winters. Here is how to choose the right system for your home.',
    intro:
      'Because Georgia winters are relatively mild compared to northern states, both electric heat pumps and natural gas furnaces are popular choices across Lawrenceville and Gwinnett County.',
    sections: [
      {
        heading: 'Heat Pumps: Dual-Season Efficiency',
        paragraphs: [
          'A heat pump provides both cooling in summer and heating in winter by reversing the flow of refrigerant. For homes without natural gas lines, modern inverter heat pumps deliver high efficiency and lower utility bills.',
        ],
      },
      {
        heading: 'Gas Furnaces: High-Output Winter Heat',
        paragraphs: [
          'Gas furnaces produce warmer supply air (110°F–130°F) during freezing nights. Pairing a gas furnace with an electric AC or heat pump (dual-fuel) offers the best of both worlds.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Heat Pump Installation in Lawrenceville, GA', to: '/heat-pump-installation-lawrenceville-ga' },
      { label: 'Furnace Installation in Lawrenceville, GA', to: '/furnace-installation-lawrenceville-ga' },
      { label: 'Heating Services', to: '/heating-services' },
    ],
  },
  {
    slug: 'what-causes-high-electricity-bills-during-summer',
    title: 'What Causes High Electricity Bills During Georgia Summers?',
    seoTitle: 'High Summer AC Electricity Bills in Georgia | Budget Repair Solutions',
    seoDescription:
      'Why is your summer power bill so high? Learn how dirty coils, low refrigerant, and outdated thermostats drive up AC energy costs.',
    primaryKeyword: 'High AC electricity bill',
    category: 'Efficiency',
    readTime: '3 min read',
    publishedDate: '2026-12-26',
    excerpt:
      'When your AC loses efficiency, it runs longer cycles to reach the same temperature—driving up your monthly electric bill.',
    intro:
      'Air conditioning accounts for the largest share of summer electricity usage in Georgia homes. If your bill jumps unexpectedly, your HVAC system is often working harder than it should.',
    sections: [
      {
        heading: 'Top Efficiency Drains',
        paragraphs: [
          'Routine maintenance and proper thermostat scheduling can often restore lost efficiency without replacing your entire unit:',
        ],
        bullets: [
          'Dirty outdoor condenser coils trapping heat',
          'Low refrigerant forcing the compressor to run continuously',
          'Leaky or uninsulated attic ductwork losing cooled air',
          'Outdated manual thermostats without programmable setbacks',
        ],
      },
    ],
    relatedLinks: [
      { label: 'HVAC Maintenance in Lawrenceville, GA', to: '/hvac-maintenance-lawrenceville-ga' },
      { label: 'Thermostat Installation in Lawrenceville, GA', to: '/thermostat-installation-lawrenceville-ga' },
    ],
  },
  {
    slug: 'when-should-you-replace-your-thermostat',
    title: 'When Should You Replace Your Home Thermostat?',
    seoTitle: 'When Should You Replace Your Thermostat? | Budget Repair Solutions',
    seoDescription:
      'Signs your thermostat is failing—from blank screens to short-cycling—and when upgrading to a smart thermostat makes sense.',
    primaryKeyword: 'Thermostat replacement',
    category: 'Efficiency',
    readTime: '3 min read',
    publishedDate: '2026-12-26',
    excerpt:
      'A faulty thermostat can mimic a major AC or furnace breakdown. Learn how to tell when it is time for a thermostat replacement.',
    intro:
      'Your thermostat is the command center of your entire HVAC system. When its internal sensors or 24-volt relays fail, your heating and cooling equipment cannot operate properly.',
    sections: [
      {
        heading: 'Signs It Is Time to Upgrade',
        paragraphs: [
          'Consider replacing your thermostat if the screen flickers, indoor temperatures do not match the display, the system short-cycles, or you want automated scheduling and remote Wi-Fi control.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Thermostat Installation in Lawrenceville, GA', to: '/thermostat-installation-lawrenceville-ga' },
      { label: 'AC Repair in Lawrenceville, GA', to: '/ac-repair-lawrenceville-ga' },
    ],
  },
  {
    slug: 'common-air-conditioning-problems-in-georgia-homes',
    title: 'Common Air Conditioning Problems in Georgia Homes',
    seoTitle: 'Common AC Problems in Georgia Homes | Budget Repair Solutions',
    seoDescription:
      'Explore the most frequent air conditioning problems in Lawrenceville and Gwinnett County homes, from clogged condensate drains to capacitor failures.',
    primaryKeyword: 'Common AC problems',
    category: 'Cooling',
    readTime: '4 min read',
    publishedDate: '2026-12-26',
    excerpt:
      'High humidity and long cooling seasons create specific wear patterns on Georgia air conditioners. Here is what local technicians see most.',
    intro:
      'Georgia’s humid subtropical climate puts unique stress on residential cooling systems compared to drier regions. Understanding these local patterns helps homeowners spot issues early.',
    sections: [
      {
        heading: 'Most Frequent Local AC Repairs',
        paragraphs: [
          'Across Lawrenceville, Snellville, Duluth, and surrounding Gwinnett County neighborhoods, our technicians most commonly resolve:',
        ],
        bullets: [
          'Algae-clogged condensate drain lines triggering float switch shutdowns',
          'Heat-stressed dual-run capacitors failing during 95°F+ heat waves',
          'Pitted outdoor contactors preventing the condenser from engaging',
          'Two-story airflow imbalances caused by undersized return ducts',
        ],
      },
    ],
    relatedLinks: [
      { label: 'HVAC Service Areas in Gwinnett County', to: '/service-areas' },
      { label: 'HVAC Repair in Lawrenceville, GA', to: '/hvac-repair-lawrenceville-ga' },
    ],
  },
  {
    slug: 'how-to-prepare-your-hvac-system-for-winter-in-georgia',
    title: 'How to Prepare Your HVAC System for Winter in Georgia',
    seoTitle: 'Winter HVAC Preparation Guide for Georgia | Budget Repair Solutions',
    seoDescription:
      'Simple steps to prepare your furnace or heat pump for Georgia winter weather, improve safety, and prevent cold-weather breakdowns.',
    primaryKeyword: 'HVAC winter preparation',
    category: 'Maintenance',
    readTime: '3 min read',
    publishedDate: '2026-12-26',
    excerpt:
      'A quick fall checklist to ensure your furnace or heat pump switches smoothly into heating mode before the first freeze.',
    intro:
      'Switching from cooling to heating after months of summer operation often reveals hidden ignition, sensor, or airflow issues. A little preparation in fall keeps your home warm when temperatures drop.',
    sections: [
      {
        heading: 'Fall Heating Readiness Checklist',
        paragraphs: [
          'Before relying on your heating system full-time, take these practical steps:',
        ],
        bullets: [
          'Replace your air filter and clear dust around supply and return vents',
          'Test heating mode early on a cool evening to check for unusual odors or noises',
          'Clear leaves and debris away from your outdoor heat pump unit',
          'Schedule a professional heating inspection to check flame sensors and heat exchangers',
        ],
      },
    ],
    relatedLinks: [
      { label: 'HVAC Maintenance in Lawrenceville, GA', to: '/hvac-maintenance-lawrenceville-ga' },
      { label: 'Heating Repair in Lawrenceville, GA', to: '/heating-repair-lawrenceville-ga' },
    ],
  },
];

export function findArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
