import { create } from 'zustand';
import { INITIAL_CATEGORIES } from '../data/categories';
import { INITIAL_ARTICLES } from '../data/news';
import type {
  ActivityLogItem,
  AdvertisementItem,
  Article,
  ArticleStatus,
  Category,
  WebsiteSettings,
} from '../types/news';
import { EXTERNAL_LINKS, PORTAL_CONFIG } from '../utils/constants';
import { slugify } from '../utils/date';

const STORAGE_KEYS = {
  ARTICLES: 'tvn_demo_articles_v1',
  CATEGORIES: 'tvn_demo_categories_v1',
  ADMIN_AUTH: 'tvn_demo_admin_auth_v1',
  ADS: 'tvn_demo_ads_v1',
  SETTINGS: 'tvn_demo_settings_v1',
  ACTIVITY: 'tvn_demo_activity_v1',
} as const;

const DEFAULT_SETTINGS: WebsiteSettings = {
  nameTe: PORTAL_CONFIG.nameTe,
  nameFullTe: PORTAL_CONFIG.nameFullTe,
  nameEn: PORTAL_CONFIG.nameEn,
  logoUrl: '',
  email: PORTAL_CONFIG.email,
  phone: PORTAL_CONFIG.phone,
  address: PORTAL_CONFIG.address,
  ePaperUrl: EXTERNAL_LINKS.ePaper,
  liveTvUrl: EXTERNAL_LINKS.liveTv,
  youtubeUrl: EXTERNAL_LINKS.youtube,
  facebookUrl: EXTERNAL_LINKS.facebook,
  instagramUrl: EXTERNAL_LINKS.instagram,
  twitterUrl: EXTERNAL_LINKS.twitter,
};

const INITIAL_ADS: AdvertisementItem[] = [
  {
    id: 'ad-demo-1',
    title: 'డిజిటల్ ఎడ్యుకేషన్ & కెరీర్ అకాడమీ (Demo Banner)',
    imageUrl:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    destinationUrl: 'https://example.com/demo-ad-banner',
    placement: 'banner',
    active: false,
    createdAt: '2026-12-17T08:00:00+05:30',
  },
  {
    id: 'ad-demo-2',
    title: 'హైదరాబాద్ రియల్ ఎస్టేట్ ఎక్స్‌పో 2026 (Demo Sidebar)',
    imageUrl:
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
    destinationUrl: 'https://example.com/demo-ad-sidebar',
    placement: 'sidebar',
    active: false,
    createdAt: '2026-12-17T08:30:00+05:30',
  },
];

const INITIAL_ACTIVITY: ActivityLogItem[] = [
  {
    id: 'act-init-1',
    action: 'సిస్టమ్ ప్రారంభం',
    detail: '22 నమూనా వార్తలు మరియు 11 విభాగాలు లోడ్ చేయబడ్డాయి',
    timestamp: '2026-12-17T09:00:00+05:30',
  },
];

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in demo mode
  }
}

export type ArticleInput = Omit<Article, 'id' | 'slug' | 'views'> & {
  slug?: string;
};

export type CategoryInput = Omit<Category, 'id'>;

export type AdvertisementInput = Omit<AdvertisementItem, 'id' | 'createdAt'>;

interface NewsStoreState {
  articles: Article[];
  categories: Category[];
  advertisements: AdvertisementItem[];
  settings: WebsiteSettings;
  activityLogs: ActivityLogItem[];
  isAdminAuthenticated: boolean;
  addArticle: (input: ArticleInput) => Article;
  updateArticle: (id: string, updates: Partial<Article>) => void;
  deleteArticle: (id: string) => void;
  toggleArticleStatus: (id: string) => void;
  addCategory: (input: CategoryInput) => Category;
  updateCategory: (id: string, updates: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  addAdvertisement: (input: AdvertisementInput) => AdvertisementItem;
  updateAdvertisement: (id: string, updates: Partial<AdvertisementItem>) => void;
  deleteAdvertisement: (id: string) => void;
  toggleAdvertisementActive: (id: string) => void;
  updateSettings: (updates: Partial<WebsiteSettings>) => void;
  loginAdmin: (username: string, password: string) => boolean;
  logoutAdmin: () => void;
  resetDemoData: () => void;
}

export const useNewsStore = create<NewsStoreState>((set, get) => {
  const pushActivity = (action: string, detail: string) => {
    const nextLogs: ActivityLogItem[] = [
      {
        id: `act-${Date.now()}`,
        action,
        detail,
        timestamp: new Date().toISOString(),
      },
      ...get().activityLogs,
    ].slice(0, 30);
    saveToStorage(STORAGE_KEYS.ACTIVITY, nextLogs);
    set({ activityLogs: nextLogs });
  };

  return {
    articles: loadFromStorage<Article[]>(STORAGE_KEYS.ARTICLES, INITIAL_ARTICLES),
    categories: loadFromStorage<Category[]>(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES),
    advertisements: loadFromStorage<AdvertisementItem[]>(STORAGE_KEYS.ADS, INITIAL_ADS),
    settings: loadFromStorage<WebsiteSettings>(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS),
    activityLogs: loadFromStorage<ActivityLogItem[]>(
      STORAGE_KEYS.ACTIVITY,
      INITIAL_ACTIVITY
    ),
    isAdminAuthenticated: loadFromStorage<boolean>(STORAGE_KEYS.ADMIN_AUTH, false),

    addArticle: (input) => {
      const baseSlug = input.slug?.trim()
        ? slugify(input.slug)
        : slugify(input.titleEn?.trim() || input.title);
      const uniqueSlug = `${baseSlug}-${Date.now().toString(36).slice(-4)}`;
      const now = new Date().toISOString();
      const newArticle: Article = {
        ...input,
        id: `art-${Date.now()}`,
        slug: uniqueSlug,
        updatedAt: now,
        views: 1,
      };
      const next = [newArticle, ...get().articles];
      saveToStorage(STORAGE_KEYS.ARTICLES, next);
      set({ articles: next });
      pushActivity('కొత్త వార్త జోడింపు', newArticle.title);
      return newArticle;
    },

    updateArticle: (id, updates) => {
      const existing = get().articles.find((a) => a.id === id);
      const next = get().articles.map((art) =>
        art.id === id
          ? { ...art, ...updates, updatedAt: new Date().toISOString() }
          : art
      );
      saveToStorage(STORAGE_KEYS.ARTICLES, next);
      set({ articles: next });
      pushActivity('వార్త సవరణ', updates.title ?? existing?.title ?? id);
    },

    deleteArticle: (id) => {
      const existing = get().articles.find((a) => a.id === id);
      const next = get().articles.filter((art) => art.id !== id);
      saveToStorage(STORAGE_KEYS.ARTICLES, next);
      set({ articles: next });
      pushActivity('వార్త తొలగింపు', existing?.title ?? id);
    },

    toggleArticleStatus: (id) => {
      let updatedTitle = id;
      let nextStatus: ArticleStatus = 'published';
      const next = get().articles.map((art) => {
        if (art.id !== id) return art;
        nextStatus = art.status === 'published' ? 'draft' : 'published';
        updatedTitle = art.title;
        return { ...art, status: nextStatus, updatedAt: new Date().toISOString() };
      });
      saveToStorage(STORAGE_KEYS.ARTICLES, next);
      set({ articles: next });
      pushActivity(
        nextStatus === 'published' ? 'వార్త ప్రచురణ' : 'డ్రాఫ్ట్‌గా మార్పు',
        updatedTitle
      );
    },

    addCategory: (input) => {
      const newCategory: Category = {
        ...input,
        id: `cat-${Date.now()}`,
        slug: input.slug.trim() ? slugify(input.slug) : slugify(input.nameEn),
      };
      const next = [...get().categories, newCategory];
      saveToStorage(STORAGE_KEYS.CATEGORIES, next);
      set({ categories: next });
      pushActivity('కొత్త విభాగం', `${newCategory.nameTe} (${newCategory.nameEn})`);
      return newCategory;
    },

    updateCategory: (id, updates) => {
      const existing = get().categories.find((c) => c.id === id);
      const next = get().categories.map((cat) =>
        cat.id === id ? { ...cat, ...updates } : cat
      );
      saveToStorage(STORAGE_KEYS.CATEGORIES, next);
      set({ categories: next });
      pushActivity(
        'విభాగం సవరణ',
        updates.nameTe ?? existing?.nameTe ?? id
      );
    },

    deleteCategory: (id) => {
      const existing = get().categories.find((c) => c.id === id);
      const next = get().categories.filter((cat) => cat.id !== id);
      saveToStorage(STORAGE_KEYS.CATEGORIES, next);
      set({ categories: next });
      pushActivity('విభాగం తొలగింపు', existing?.nameTe ?? id);
    },

    addAdvertisement: (input) => {
      const newAd: AdvertisementItem = {
        ...input,
        id: `ad-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      const next = [newAd, ...get().advertisements];
      saveToStorage(STORAGE_KEYS.ADS, next);
      set({ advertisements: next });
      pushActivity('కొత్త ప్రకటన', newAd.title);
      return newAd;
    },

    updateAdvertisement: (id, updates) => {
      const existing = get().advertisements.find((a) => a.id === id);
      const next = get().advertisements.map((ad) =>
        ad.id === id ? { ...ad, ...updates } : ad
      );
      saveToStorage(STORAGE_KEYS.ADS, next);
      set({ advertisements: next });
      pushActivity('ప్రకటన సవరణ', updates.title ?? existing?.title ?? id);
    },

    deleteAdvertisement: (id) => {
      const existing = get().advertisements.find((a) => a.id === id);
      const next = get().advertisements.filter((ad) => ad.id !== id);
      saveToStorage(STORAGE_KEYS.ADS, next);
      set({ advertisements: next });
      pushActivity('ప్రకటన తొలగింపు', existing?.title ?? id);
    },

    toggleAdvertisementActive: (id) => {
      let adTitle = id;
      let isActive = false;
      const next = get().advertisements.map((ad) => {
        if (ad.id !== id) return ad;
        isActive = !ad.active;
        adTitle = ad.title;
        return { ...ad, active: isActive };
      });
      saveToStorage(STORAGE_KEYS.ADS, next);
      set({ advertisements: next });
      pushActivity(isActive ? 'ప్రకటన యాక్టివేట్' : 'ప్రకటన డీయాక్టివేట్', adTitle);
    },

    updateSettings: (updates) => {
      const next = { ...get().settings, ...updates };
      saveToStorage(STORAGE_KEYS.SETTINGS, next);
      set({ settings: next });
      pushActivity('వెబ్‌సైట్ సెట్టింగ్స్', 'పోర్టల్ సెట్టింగ్స్ నవీకరించబడ్డాయి');
    },

    loginAdmin: (username, password) => {
      const valid = username.trim() === 'admin' && password === 'admin123';
      if (valid) {
        saveToStorage(STORAGE_KEYS.ADMIN_AUTH, true);
        set({ isAdminAuthenticated: true });
        pushActivity('అడ్మిన్ లాగిన్', 'డెమో అడ్మిన్ ప్యానెల్‌లోకి లాగిన్ అయ్యారు');
      }
      return valid;
    },

    logoutAdmin: () => {
      saveToStorage(STORAGE_KEYS.ADMIN_AUTH, false);
      set({ isAdminAuthenticated: false });
      pushActivity('అడ్మిన్ లాగ్ అవుట్', 'సెషన్ ముగించబడింది');
    },

    resetDemoData: () => {
      saveToStorage(STORAGE_KEYS.ARTICLES, INITIAL_ARTICLES);
      saveToStorage(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
      saveToStorage(STORAGE_KEYS.ADS, INITIAL_ADS);
      saveToStorage(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
      saveToStorage(STORAGE_KEYS.ACTIVITY, INITIAL_ACTIVITY);
      set({
        articles: INITIAL_ARTICLES,
        categories: INITIAL_CATEGORIES,
        advertisements: INITIAL_ADS,
        settings: DEFAULT_SETTINGS,
        activityLogs: INITIAL_ACTIVITY,
      });
    },
  };
});
