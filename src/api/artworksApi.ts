import type { ArtworkApiResponse } from "../types";

const API_BASE_URL = "https://api.artic.edu/api/v1/artworks";
const API_FIELDS = "id,title,artist_display,place_of_origin,inscriptions,date_start,date_end";
const PAGE_LIMIT = 12;

export const fetchArtworks = async (page: number): Promise<ArtworkApiResponse> => {
  const url = `${API_BASE_URL}?page=${page}&limit=${PAGE_LIMIT}&fields=${API_FIELDS}`;
  
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  
  return response.json();
};
