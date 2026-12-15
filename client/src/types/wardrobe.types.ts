export interface ClothingImage {
  url: string;
  publicId: string;
}

export type TryOnCategory =
  | "upper_body"
  | "lower_body"
  | "dresses"
  | "unsupported";

export interface ClothingItem {
  _id: string;
  user: string;
  name: string;
  description: string;
  image: ClothingImage;
  category: string;
  subcategory: string;
  colors: string[];
  pattern: string;
  material: string;
  occasions: string[];
  seasons: string[];
  brand: string;
  isFavorite: boolean;
  timesWorn: number;
  lastWornAt: string | null;
  aiGenerated: boolean;
  tryOnCategory: TryOnCategory;
  createdAt: string;
  updatedAt: string;
}

export interface ClothingFormData {
  name: string;
  description: string;
  category: string;
  subcategory: string;
  colors: string[];
  pattern: string;
  material: string;
  occasions: string[];
  seasons: string[];
  brand: string;
}

export interface WardrobeQuery {
  search?: string;
  category?: string;
  color?: string;
  occasion?: string;
  favorite?: boolean;
  sort?: string;
  page?: number;
  limit?: number;
}

export interface Pagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
}

export interface WardrobeResponse {
  success: boolean;
  items: ClothingItem[];
  pagination: Pagination;
}

export interface ClothingResponse {
  success: boolean;
  message?: string;
  item: ClothingItem;
}

export interface DeleteClothingResponse {
  success: boolean;
  message: string;
}

export interface UpdateClothingRequest {
  id: string;
  data: FormData;
}

export interface FavoriteRequest {
  id: string;
  isFavorite: boolean;
}

export interface WardrobeStats {
  totalItems: number;
  favoriteItems: number;
  categoryBreakdown: {
    category: string;
    count: number;
  }[];
  recentlyAdded: ClothingItem[];
}

export interface WardrobeStatsResponse {
  success: boolean;
  stats: WardrobeStats;
}