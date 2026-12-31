export interface Product {
  readonly number: string;
  readonly slug: string;
  readonly name: string;
  readonly tagline: string;
  readonly summary: string;
  readonly platform: string;
  readonly network: string;
  readonly privacy: string;
  readonly packageName: string;
  readonly icon: string;
  readonly links: {
    readonly overview: string;
    readonly privacy: string;
    readonly support: string;
  };
}

export const products: readonly Product[] = [
  {
    number: '01',
    slug: 'arc',
    name: 'ARC Ballistics',
    tagline: 'Offline external ballistics solver, DOPE table & reticle holdover instrument.',
    summary:
      'Offline external-ballistics calculation instrument for Android built for 3-DOF RK4 trajectory modeling, DOPE card generation, and interactive optical reticle holdover visualization. Runs 100% locally with zero permissions, zero ads, and zero tracking.',
    platform: 'Android',
    network: 'Offline',
    privacy: 'Zero permissions · 100% Offline',
    packageName: 'com.arcballistics.app',
    icon: '/images/arc-icon.png',
    links: {
      overview: '/docs/arc-overview/',
      privacy: '/arc/privacy/',
      support: '/docs/support/',
    },
  },
  {
    number: '02',
    slug: 'slate',
    name: 'Slate',
    tagline: 'Offline Markdown notes & tasks with a home-screen widget.',
    summary:
      'Offline notes and tasks app for Android with a live Markdown editor, folders, search, and a resizable home-screen widget. Notes stay on your device until you choose to copy, share, save, or back them up. Zero permissions to grant, zero ads, and zero tracking.',
    platform: 'Android',
    network: 'Offline',
    privacy: 'Zero permissions · 100% Offline',
    packageName: 'com.rationalendeavors.slate.app',
    icon: '/images/slate-icon.png',
    links: {
      overview: '/docs/slate-overview/',
      privacy: '/slate/privacy/',
      support: '/docs/support/',
    },
  },
  {
    number: '03',
    slug: 'metered',
    name: 'METERED',
    tagline: 'Live GPS workout instrument for distance, time & speed.',
    summary:
      'GPS workout instrument for Android that shows live distance, time, and speed in the app and on a resizable home-screen widget. It uses your location for live measurements and saves no route or workout history. No internet permission, no account, zero ads, and zero analytics.',
    platform: 'Android',
    network: 'No internet permission',
    privacy: 'Uses location, never saves it · No workout history',
    packageName: 'com.rationalendeavors.metered.app',
    icon: '/images/metered-icon.png',
    links: {
      overview: '/docs/metered-overview/',
      privacy: '/metered/privacy/',
      support: '/docs/support/',
    },
  },
];
