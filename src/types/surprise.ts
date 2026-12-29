export type SceneId =
  | 'envelope'
  | 'dark-room'
  | 'celebration'
  | 'cake'
  | 'wish'
  | 'memories'
  | 'letter'
  | 'finale';

export const SCENE_ORDER: SceneId[] = [
  'envelope',
  'dark-room',
  'celebration',
  'cake',
  'wish',
  'memories',
  'letter',
  'finale',
];

export interface MemoryItem {
  id: string;
  caption: string;
  note?: string;
  images: string[];
  tiltDeg: number;
}

export interface SurpriseConfig {
  recipientName: string;
  senderName: string;
  year: string;
  dateLabel: string;
  letterGreeting: string;
  letterParagraphs: string[];
  letterClosing: string;
  finaleLine: string;
  memories: MemoryItem[];
}

export const STORYBOOK_ASSETS = {
  envelope: '/src/assets/images/envelope_floral_1798356220668.jpg',
  teddyCelebration: '/src/assets/images/teddy_celebration_1798356221106.jpg',
  teddyWishing: '/src/assets/images/teddy_wishing_1798356221354.jpg',
  memoryPicnic: '/src/assets/images/memory_picnic_1798356220059.jpg',
  memoryStars: '/src/assets/images/memory_stars_1798356220433.jpg',
  memoryCake: '/src/assets/images/memory_cake_1798356220719.jpg',
} as const;

export const DEFAULT_SURPRISE_CONFIG: SurpriseConfig = {
  recipientName: 'Merii Jaannn',
  senderName: 'Forever yours',
  year: '2027',
  dateLabel: '1 January 2027',
  letterGreeting:
    "Another year of us, another year of loving each other across miles. 🤍 It's crazy how we've spent a lot of time doing long distance, missing hugs, counting days and finding happiness in little moments together. ✨",
  letterParagraphs: [
    'This time, having you here, making memories, spending those precious moments together and finally being able to hold you after so much waiting felt like a dream I wish I could relive a thousand times. 🥹',
    "As we step into 2027, Ik we'll have our share of endless fights, arguments and all. Tuc mainu daantde v bohot ho but yea ik mai tuhanu tang v bohot zyada krdi hn, 🤭 but at the end of the day, it's always going to be us. Chaahe asi kinna v lrhh layiye, asi hmesha kathe hi rahange. 🤞❤️ And no matter how angry I get or how much I cry, mai ro ke v tuhaade kol hi aawangi. Because you're my favourite person and my home. 🏡💕",
    'Thank you for being my life, mera dil, my forever person, my biggest supporter, my favourite notification and someone like my father. 🫶',
    "Here's to another year of choosing each other, loving each other and growing together. ✨",
    "I love you endlessly, and I can't wait for all the beautiful memories we're yet to make. 💖",
  ],
  letterClosing: 'Forever yours 💌',
  finaleLine: 'May this year bring you countless little reasons to smile.',
  memories: [
    {
      id: 'memory-1',
      caption: 'getting a grown man do all this through a screen..haha',
      images: [
        '/assets/aistudio/WhatsApp_Image_2026-12-29_at_6.27.18_PM__1__b2753e02.jpeg',
        '/assets/aistudio/WhatsApp_Image_2026-12-29_at_6.27.18_PM_1395c825.jpeg',
      ],
      tiltDeg: -5,
    },
    {
      id: 'memory-2',
      caption: 'meeting too long after the long distance🥹',
      images: [
        '/assets/aistudio/WhatsApp_Image_2026-12-29_at_6.30.49_PM_55113dee.jpeg',
        '/assets/aistudio/WhatsApp_Image_2026-12-29_at_6.30.36_PM_d1bf392d.jpeg',
      ],
      tiltDeg: 3,
    },
    {
      id: 'memory-3',
      caption: 'Forever yours♾️',
      images: [
        '/assets/aistudio/WhatsApp_Image_2026-12-29_at_6.41.10_PM_e62aa442.jpeg',
        '/assets/aistudio/WhatsApp_Image_2026-12-29_at_6.41.22_PM_235ec7d3.jpeg',
      ],
      tiltDeg: -3,
    },
    {
      id: 'memory-4',
      caption: 'Our cutesy moments💕🤗',
      images: [
        '/assets/aistudio/WhatsApp_Image_2026-12-29_at_6.42.22_PM_334d6db5.jpeg',
        '/assets/aistudio/WhatsApp_Image_2026-12-29_at_6.42.35_PM_6dc8d842.jpeg',
        '/assets/aistudio/WhatsApp_Image_2026-12-29_at_6.42.46_PM_0a5b9e5b.jpeg',
      ],
      tiltDeg: 4,
    },
    {
      id: 'memory-5',
      caption: 'The coziest moments🥰',
      images: [
        '/assets/aistudio/WhatsApp_Image_2026-12-29_at_6.47.24_PM_4a3f42a3.jpeg',
        '/assets/aistudio/WhatsApp_Image_2026-12-29_at_6.47.36_PM_79e4f888.jpeg',
      ],
      tiltDeg: -4,
    },
    {
      id: 'memory-6',
      caption: 'late night time spent😚',
      images: [
        '/assets/aistudio/WhatsApp_Image_2026-12-29_at_6.49.31_PM_c8daacb9.jpeg',
        '/assets/aistudio/WhatsApp_Image_2026-12-29_at_6.49.19_PM_8c647462.jpeg',
        '/assets/aistudio/WhatsApp_Image_2026-12-29_at_6.49.09_PM_49fbfa82.jpeg',
      ],
      tiltDeg: 3,
    },
    {
      id: 'memory-7',
      caption: 'Our first trip🤩✨',
      images: [
        '/assets/aistudio/WhatsApp_Image_2026-12-29_at_6.52.12_PM_cd4d2b32.jpeg',
        '/assets/aistudio/WhatsApp_Image_2026-12-29_at_6.52.02_PM_59f6b65b.jpeg',
        '/assets/aistudio/WhatsApp_Image_2026-12-29_at_6.50.04_PM_e2ff600f.jpeg',
        '/assets/aistudio/WhatsApp_Image_2026-12-29_at_6.49.51_PM_972e9e36.jpeg',
        '/assets/aistudio/WhatsApp_Image_2026-12-29_at_6.49.42_PM_c4abb319.jpeg',
      ],
      tiltDeg: -2,
    },
  ],
};

const STORAGE_KEY = 'ny_surprise_config_v1';

interface EncodedPayload {
  r: string;
  s: string;
  y: string;
  d: string;
  g: string;
  p: string[];
  c: string;
  f: string;
  m: string[];
}

function utf8ToBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToUtf8(input: string): string {
  const normalized = input.replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeConfigToShareUrl(config: SurpriseConfig): string {
  const payload: EncodedPayload = {
    r: config.recipientName,
    s: config.senderName,
    y: config.year,
    d: config.dateLabel,
    g: config.letterGreeting,
    p: config.letterParagraphs,
    c: config.letterClosing,
    f: config.finaleLine,
    m: config.memories.map((mem) => mem.caption),
  };

  const encoded = utf8ToBase64Url(JSON.stringify(payload));
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = `s=${encoded}`;
  return url.toString();
}

export function decodeConfigFromUrl(): SurpriseConfig | null {
  try {
    const hash = window.location.hash;
    if (!hash || !hash.startsWith('#s=')) {
      return null;
    }
    const raw = hash.slice(3);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(base64UrlToUtf8(raw)) as Partial<EncodedPayload>;
    if (!parsed || typeof parsed !== 'object') {
      return null;
    }

    const base = DEFAULT_SURPRISE_CONFIG;
    return {
      recipientName:
        typeof parsed.r === 'string' && parsed.r.trim() ? parsed.r.trim().slice(0, 60) : base.recipientName,
      senderName:
        typeof parsed.s === 'string' && parsed.s.trim() ? parsed.s.trim().slice(0, 60) : base.senderName,
      year:
        typeof parsed.y === 'string' && parsed.y.trim() ? parsed.y.trim().slice(0, 12) : base.year,
      dateLabel:
        typeof parsed.d === 'string' && parsed.d.trim() ? parsed.d.trim().slice(0, 40) : base.dateLabel,
      letterGreeting:
        typeof parsed.g === 'string' && parsed.g.trim() ? parsed.g.trim().slice(0, 120) : base.letterGreeting,
      letterParagraphs:
        Array.isArray(parsed.p) && parsed.p.length > 0
          ? parsed.p
              .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
              .map((item) => item.trim().slice(0, 600))
              .slice(0, 6)
          : base.letterParagraphs,
      letterClosing:
        typeof parsed.c === 'string' && parsed.c.trim() ? parsed.c.trim().slice(0, 120) : base.letterClosing,
      finaleLine:
        typeof parsed.f === 'string' && parsed.f.trim() ? parsed.f.trim().slice(0, 160) : base.finaleLine,
      memories: [
        {
          ...base.memories[0],
          caption:
            Array.isArray(parsed.m) && typeof parsed.m[0] === 'string' && parsed.m[0].trim()
              ? parsed.m[0].trim().slice(0, 60)
              : base.memories[0].caption,
        },
        {
          ...base.memories[1],
          caption:
            Array.isArray(parsed.m) && typeof parsed.m[1] === 'string' && parsed.m[1].trim()
              ? parsed.m[1].trim().slice(0, 60)
              : base.memories[1].caption,
        },
        {
          ...base.memories[2],
          caption:
            Array.isArray(parsed.m) && typeof parsed.m[2] === 'string' && parsed.m[2].trim()
              ? parsed.m[2].trim().slice(0, 60)
              : base.memories[2].caption,
        },
      ],
    };
  } catch {
    return null;
  }
}

export function loadInitialConfig(): SurpriseConfig {
  const fromUrl = decodeConfigFromUrl();
  if (fromUrl) {
    return fromUrl;
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return DEFAULT_SURPRISE_CONFIG;
    }
    const parsed = JSON.parse(saved) as Partial<SurpriseConfig>;
    if (!parsed || !parsed.recipientName) {
      return DEFAULT_SURPRISE_CONFIG;
    }
    return {
      ...DEFAULT_SURPRISE_CONFIG,
      ...parsed,
      memories: [
        {
          ...DEFAULT_SURPRISE_CONFIG.memories[0],
          ...(parsed.memories?.[0] ?? {}),
        },
        {
          ...DEFAULT_SURPRISE_CONFIG.memories[1],
          ...(parsed.memories?.[1] ?? {}),
        },
        {
          ...DEFAULT_SURPRISE_CONFIG.memories[2],
          ...(parsed.memories?.[2] ?? {}),
        },
      ],
    };
  } catch {
    return DEFAULT_SURPRISE_CONFIG;
  }
}

export function saveLocalConfig(config: SurpriseConfig): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage quota errors
  }
}
