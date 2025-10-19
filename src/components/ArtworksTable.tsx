import React from 'react';
import { DataTable, type DataTablePageEvent, type DataTableSelectionMultipleChangeEvent } from 'primereact/datatable';
import { Column } from 'primereact/column';
import type { Artwork, Pagination } from '../types';
import { SelectionPanel } from './SelectionPanel';

interface ArtworksTableProps {
  artworks: Artwork[];
  pagination: Pagination | null;
  loading: boolean;
  onPageChange: (event: DataTablePageEvent) => void;
  selectedArtworks: Artwork[];
  onSelectionChange: (event: DataTableSelectionMultipleChangeEvent<Artwork[]>) => void;
  onSelectN: (count: number) => void;
}

export const ArtworksTable: React.FC<ArtworksTableProps> = ({
  artworks,
  pagination,
  loading,
  onPageChange,
  selectedArtworks,
  onSelectionChange,
  onSelectN
}) => {
  
  const selectionHeader = <SelectionPanel onSelectN={onSelectN} />;

  return (
    <div className="card">
      <DataTable
        value={artworks}
        loading={loading}
        paginator
        lazy
        rows={pagination?.limit ?? 12}
        totalRecords={pagination?.total ?? 0}
        first={((pagination?.current_page ?? 1) - 1) * (pagination?.limit ?? 12)}
        onPage={onPageChange}
        selection={selectedArtworks}
        onSelectionChange={onSelectionChange}
        selectionMode="multiple"
        cellSelection={false}
        dataKey="id"
        tableStyle={{ minWidth: '50rem' }}
      >
        <Column selectionMode="multiple" header={selectionHeader} headerStyle={{ width: '4rem' }} />
        <Column field="title" header="Title" sortable />
        <Column field="artist_display" header="Artist" style={{ width: '20%' }} />
        <Column field="place_of_origin" header="Place of Origin" sortable />
        <Column field="date_start" header="Start Date" sortable />
        <Column field="date_end" header="End Date" sortable />
      </DataTable>
    </div>
  );
};
