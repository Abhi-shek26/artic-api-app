import { useState, useEffect, useCallback } from 'react';
import type { Artwork, Pagination } from '../types';
import { fetchArtworks } from '../api/artworksApi';

export const useArtworks = () => {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  useEffect(() => {
    setLoading(true);
    fetchArtworks(currentPage)
      .then(data => {
        setArtworks(data.data);
        setPagination(data.pagination);
        setError(null);
      })
      .catch(err => {
        console.error("Failed to fetch artworks:", err);
        setError("Failed to load artworks. Please try again later.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [currentPage]);

  const onPageChange = useCallback((event: { page: number }) => {
    setCurrentPage(event.page + 1); 
  }, []);
  
  const onSelectionChange = useCallback((event: { value: Artwork[] }) => {
    const newSelectedArtworks = event.value;
    setSelectedIds(prevSelectedIds => {
      const newIds = new Set(prevSelectedIds);
      const currentPageIds = new Set(artworks.map(aw => aw.id));

      currentPageIds.forEach(id => {
        if (newIds.has(id) && !newSelectedArtworks.some(aw => aw.id === id)) {
          newIds.delete(id);
        }
      });

      newSelectedArtworks.forEach(aw => {
        if (!newIds.has(aw.id)) {
          newIds.add(aw.id);
        }
      });

      return newIds;
    });
  }, [artworks, selectedIds]);
  
  const selectNItems = useCallback(async (count: number) => {
    if (count <= 0) {
      setSelectedIds(new Set());
      return;
    }

    setLoading(true);
    try {
      const pageLimit = 12; 
      const pagesToFetch = Math.ceil(count / pageLimit);
      const pageNumbers = Array.from({ length: pagesToFetch }, (_, i) => i + 1);

      const pagePromises = pageNumbers.map(page => fetchArtworks(page));
      const pageResults = await Promise.all(pagePromises);
      
      const allArtworks = pageResults.flatMap(result => result.data);
      
      const idsToSelect = new Set(allArtworks.slice(0, count).map(aw => aw.id));
      
      setSelectedIds(idsToSelect);

    } catch (err) {
      console.error("Failed to select N items:", err);
      setError("Could not perform selection. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  const selectedArtworksOnPage = artworks.filter(artwork => selectedIds.has(artwork.id));

  return {
    artworks,
    pagination,
    loading,
    error,
    onPageChange,
    selectedArtworksOnPage,
    onSelectionChange,
    selectNItems,
  };
};