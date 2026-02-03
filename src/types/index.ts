export type FilterType = 'all' | 'underground' | 'nightclub' | 'electronic' | 'discover';

export type SortOption = 'date' | 'price' | 'popularity';

export interface FilterState {
  minAttendees?: number;
  date?: string;
  distance?: string;
  price?: string;
}

export interface FilterCategories {
  label: string;
  value: FilterType;
  isSpecial?: boolean;
}
