export type ThemeId = 'emerald' | 'burgundy' | 'obsidian' | 'indigo' | 'navy';

export interface PortfolioTheme {
  id: ThemeId;
  name: string;
  subtitle: string;
  swatchPrimary: string;
  swatchAccent: string;
  colors: {
    bg950: string;
    bg900: string;
    bg850: string;
    bg800: string;
    bg700: string;
    accent600: string;
    accent500: string;
    accent300: string;
    accent100: string;
    ink100: string;
    bg950Rgb: string;
    bg800Rgb: string;
    accent500Rgb: string;
    accent300Rgb: string;
    accent100Rgb: string;
  };
  globe: {
    oceanRgb: [number, number, number];
    landRgb: [number, number, number];
    rimHex: number;
    brassHex: number;
    darkBrassHex: number;
    leatherHex: number;
    spineStops: [string, string, string];
    accentCss: string;
    fillLightHex: number;
  };
  bokeh: {
    baseStops: [string, string, string];
    deepOrbRgb: [string, string, string, string];
  };
}

export const PORTFOLIO_THEMES: PortfolioTheme[] = [
  {
    id: 'emerald',
    name: 'Royal Emerald',
    subtitle: 'Emerald & Champagne Gold',
    swatchPrimary: '#051B14',
    swatchAccent: '#DFB152',
    colors: {
      bg950: '#02110C',
      bg900: '#051B14',
      bg850: '#07241B',
      bg800: '#0D3528',
      bg700: '#154B39',
      accent600: '#B6862C',
      accent500: '#DFB152',
      accent300: '#F5D68A',
      accent100: '#FDF0C4',
      ink100: '#ECF2EE',
      bg950Rgb: '2, 17, 12',
      bg800Rgb: '13, 53, 40',
      accent500Rgb: '223, 177, 82',
      accent300Rgb: '245, 214, 138',
      accent100Rgb: '253, 240, 196',
    },
    globe: {
      oceanRgb: [8, 42, 31],
      landRgb: [204, 154, 64],
      rimHex: 0xf5d68a,
      brassHex: 0xe4b554,
      darkBrassHex: 0x9c7022,
      leatherHex: 0x07261b,
      spineStops: ['#124231', '#08241A', '#03120D'],
      accentCss: '#DFB152',
      fillLightHex: 0x4ca683,
    },
    bokeh: {
      baseStops: ['#03110C', '#051B14', '#020C08'],
      deepOrbRgb: [
        'rgba(22, 84, 62, ALPHA)',
        'rgba(13, 53, 40, ALPHA)',
        'rgba(8, 36, 27, ALPHA)',
        'rgba(5, 27, 20, 0)',
      ],
    },
  },
  {
    id: 'burgundy',
    name: 'Imperial Burgundy',
    subtitle: 'Oxblood & Antique Gold',
    swatchPrimary: '#1B070E',
    swatchAccent: '#E0B153',
    colors: {
      bg950: '#110408',
      bg900: '#1B070E',
      bg850: '#240B14',
      bg800: '#34111D',
      bg700: '#491929',
      accent600: '#B8832E',
      accent500: '#E0B153',
      accent300: '#F6D790',
      accent100: '#FCEFC8',
      ink100: '#F4ECEF',
      bg950Rgb: '17, 4, 8',
      bg800Rgb: '52, 17, 29',
      accent500Rgb: '224, 177, 83',
      accent300Rgb: '246, 215, 144',
      accent100Rgb: '252, 239, 200',
    },
    globe: {
      oceanRgb: [46, 12, 24],
      landRgb: [205, 152, 62],
      rimHex: 0xf6d790,
      brassHex: 0xe3b14c,
      darkBrassHex: 0x9b6e22,
      leatherHex: 0x2b0d17,
      spineStops: ['#471728', '#270B15', '#130409'],
      accentCss: '#E0B153',
      fillLightHex: 0x9c4866,
    },
    bokeh: {
      baseStops: ['#110408', '#1B070E', '#0B0205'],
      deepOrbRgb: [
        'rgba(84, 24, 44, ALPHA)',
        'rgba(52, 17, 29, ALPHA)',
        'rgba(34, 10, 18, ALPHA)',
        'rgba(27, 7, 14, 0)',
      ],
    },
  },
  {
    id: 'obsidian',
    name: 'Obsidian Copper',
    subtitle: 'Charcoal & Rose Copper',
    swatchPrimary: '#0E1117',
    swatchAccent: '#DA8E5A',
    colors: {
      bg950: '#07090D',
      bg900: '#0E1117',
      bg850: '#131720',
      bg800: '#1C222E',
      bg700: '#283142',
      accent600: '#AE693B',
      accent500: '#DA8E5A',
      accent300: '#F1B98D',
      accent100: '#FDE0C6',
      ink100: '#ECEEF2',
      bg950Rgb: '7, 9, 13',
      bg800Rgb: '28, 34, 46',
      accent500Rgb: '218, 142, 90',
      accent300Rgb: '241, 185, 141',
      accent100Rgb: '253, 224, 198',
    },
    globe: {
      oceanRgb: [20, 26, 36],
      landRgb: [208, 132, 82],
      rimHex: 0xf1b98d,
      brassHex: 0xde925f,
      darkBrassHex: 0x945731,
      leatherHex: 0x161b25,
      spineStops: ['#262F40', '#151A24', '#0A0D12'],
      accentCss: '#DA8E5A',
      fillLightHex: 0x627ba6,
    },
    bokeh: {
      baseStops: ['#07090D', '#0E1117', '#050609'],
      deepOrbRgb: [
        'rgba(44, 54, 72, ALPHA)',
        'rgba(28, 34, 46, ALPHA)',
        'rgba(19, 23, 32, ALPHA)',
        'rgba(14, 17, 23, 0)',
      ],
    },
  },
  {
    id: 'indigo',
    name: 'Royal Indigo',
    subtitle: 'Deep Plum & Platinum',
    swatchPrimary: '#110C24',
    swatchAccent: '#C9D4E6',
    colors: {
      bg950: '#090616',
      bg900: '#110C24',
      bg850: '#171130',
      bg800: '#221A44',
      bg700: '#312660',
      accent600: '#98A6BE',
      accent500: '#C9D4E6',
      accent300: '#E8EFF8',
      accent100: '#FFFFFF',
      ink100: '#EEF0F7',
      bg950Rgb: '9, 6, 22',
      bg800Rgb: '34, 26, 68',
      accent500Rgb: '201, 212, 230',
      accent300Rgb: '232, 239, 248',
      accent100Rgb: '255, 255, 255',
    },
    globe: {
      oceanRgb: [24, 18, 52],
      landRgb: [195, 208, 228],
      rimHex: 0xe8eff8,
      brassHex: 0xcbd6e8,
      darkBrassHex: 0x818ea6,
      leatherHex: 0x1a1436,
      spineStops: ['#2D2359', '#191334', '#0C091C'],
      accentCss: '#C9D4E6',
      fillLightHex: 0x7c74c9,
    },
    bokeh: {
      baseStops: ['#090616', '#110C24', '#060410'],
      deepOrbRgb: [
        'rgba(52, 40, 102, ALPHA)',
        'rgba(34, 26, 68, ALPHA)',
        'rgba(22, 17, 46, ALPHA)',
        'rgba(17, 12, 36, 0)',
      ],
    },
  },
  {
    id: 'navy',
    name: 'Sapphire Navy',
    subtitle: 'Midnight Navy & Gold',
    swatchPrimary: '#0B1424',
    swatchAccent: '#D6AD55',
    colors: {
      bg950: '#070E1A',
      bg900: '#0B1424',
      bg850: '#0F1B30',
      bg800: '#14243B',
      bg700: '#1D3252',
      accent600: '#B38D3D',
      accent500: '#D6AD55',
      accent300: '#EBD08B',
      accent100: '#F9EBC3',
      ink100: '#AAB4C3',
      bg950Rgb: '7, 14, 26',
      bg800Rgb: '20, 36, 59',
      accent500Rgb: '214, 173, 85',
      accent300Rgb: '235, 208, 139',
      accent100Rgb: '249, 235, 195',
    },
    globe: {
      oceanRgb: [11, 22, 42],
      landRgb: [204, 158, 72],
      rimHex: 0xebd08b,
      brassHex: 0xd9af57,
      darkBrassHex: 0x97732c,
      leatherHex: 0x101e34,
      spineStops: ['#1A2E4D', '#101E34', '#08101E'],
      accentCss: '#D6AD55',
      fillLightHex: 0x5c82ba,
    },
    bokeh: {
      baseStops: ['#070E1A', '#0B1424', '#060C17'],
      deepOrbRgb: [
        'rgba(24, 44, 74, ALPHA)',
        'rgba(20, 36, 59, ALPHA)',
        'rgba(13, 24, 42, ALPHA)',
        'rgba(11, 20, 36, 0)',
      ],
    },
  },
];

export const DEFAULT_THEME_ID: ThemeId = 'navy';

export function getPortfolioTheme(id: ThemeId): PortfolioTheme {
  return PORTFOLIO_THEMES.find((t) => t.id === id) ?? PORTFOLIO_THEMES[0];
}

export function applyThemeCssVars(theme: PortfolioTheme) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const c = theme.colors;
  root.style.setProperty('--theme-bg-950', c.bg950);
  root.style.setProperty('--theme-bg-900', c.bg900);
  root.style.setProperty('--theme-bg-850', c.bg850);
  root.style.setProperty('--theme-bg-800', c.bg800);
  root.style.setProperty('--theme-bg-700', c.bg700);
  root.style.setProperty('--theme-accent-600', c.accent600);
  root.style.setProperty('--theme-accent-500', c.accent500);
  root.style.setProperty('--theme-accent-300', c.accent300);
  root.style.setProperty('--theme-accent-100', c.accent100);
  root.style.setProperty('--theme-ink-100', c.ink100);
  root.style.setProperty('--theme-bg-950-rgb', c.bg950Rgb);
  root.style.setProperty('--theme-bg-800-rgb', c.bg800Rgb);
  root.style.setProperty('--theme-accent-500-rgb', c.accent500Rgb);
  root.style.setProperty('--theme-accent-300-rgb', c.accent300Rgb);
  root.style.setProperty('--theme-accent-100-rgb', c.accent100Rgb);
}
