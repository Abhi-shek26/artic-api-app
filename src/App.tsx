import type { DataTablePageEvent } from 'primereact/datatable';
import { useArtworks } from './hooks/useArtworks';
import { ArtworksTable } from './components/ArtworksTable';
import './App.css';

function App() {
  const {
    artworks,
    pagination,
    loading,
    error,
    onPageChange,
    selectedArtworksOnPage,
    onSelectionChange,
    selectNItems
  } = useArtworks();

  const handlePageChange = (event: DataTablePageEvent) => {
    if (typeof event?.page === 'number') {
      onPageChange({ page: event.page });
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Artworks from the Art Institute of Chicago</h1>
      </header>
      <main>
        {error && <div className="p-error">{error}</div>}
        <ArtworksTable
          artworks={artworks}
          pagination={pagination}
          loading={loading}
          onPageChange={handlePageChange}
          selectedArtworks={selectedArtworksOnPage}
          onSelectionChange={onSelectionChange}
          onSelectN={selectNItems}
        />
      </main>
    </div>
  );
}

export default App;
