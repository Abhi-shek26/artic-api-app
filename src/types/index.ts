export interface Artwork {
  id: number;
  title: string;
  artist_display: string;
  place_of_origin: string;
  inscriptions: string;
  date_start: number;
  date_end: number;
}

export interface Pagination {
  total: number;
  limit: number;
  offset: number;
  current_page: number;
  total_pages: number;
}

export interface ArtworkApiResponse {
  pagination: Pagination;
  data: Artwork[];
}
