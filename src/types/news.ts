export type ArticleStatus = 'published' | 'draft';

export interface Category {
  id: string;
  nameTe: string;
  nameEn: string;
  slug: string;
  description?: string;
}

export interface Article {
  id: string;
  title: string;
  titleEn?: string;
  subheading?: string;
  shortDescription: string;
  shortDescriptionEn?: string;
  content: string;
  categorySlug: string;
  imageUrl: string;
  author: string;
  publishedAt: string;
  updatedAt?: string;
  featured: boolean;
  breaking?: boolean;
  status: ArticleStatus;
  slug: string;
  views?: number;
}

export type AdPlacement = 'header' | 'banner' | 'sidebar' | 'inline';

export interface AdvertisementItem {
  id: string;
  title: string;
  imageUrl: string;
  destinationUrl: string;
  placement: AdPlacement;
  active: boolean;
  createdAt: string;
}

export interface WebsiteSettings {
  nameTe: string;
  nameFullTe: string;
  nameEn: string;
  logoUrl?: string;
  email: string;
  phone: string;
  address: string;
  ePaperUrl: string;
  liveTvUrl: string;
  youtubeUrl: string;
  facebookUrl: string;
  instagramUrl: string;
  twitterUrl: string;
}

export interface ActivityLogItem {
  id: string;
  action: string;
  detail: string;
  timestamp: string;
}
