import React, { useRef, useState } from 'react';
import { OverlayPanel } from 'primereact/overlaypanel';
import { Button } from 'primereact/button';
import { InputNumber, type InputNumberValueChangeEvent } from 'primereact/inputnumber';

interface SelectionPanelProps {
  onSelectN: (count: number) => void;
}

export const SelectionPanel: React.FC<SelectionPanelProps> = ({ onSelectN }) => {
  const op = useRef<OverlayPanel>(null);
  const [numToSelect, setNumToSelect] = useState<number>(10);

  const handleSubmit = () => {
    onSelectN(numToSelect);
    op.current?.hide();
  };
  
  const handleInputChange = (e: InputNumberValueChangeEvent) => {
    if (e.value != null) {
      setNumToSelect(e.value);
    }
  };

  const headerTemplate = (
    <div className="flex align-items-center justify-content-center">
      <Button
        type="button"
        icon="pi pi-chevron-down"
        onClick={(e) => op.current?.toggle(e)}
        className="p-button-text p-button-secondary"
        aria-haspopup
        aria-controls="overlay_panel"
      />
      <OverlayPanel ref={op} id="overlay_panel">
        <div className="flex flex-column gap-3 p-fluid p-3 w-16rem">
          <label htmlFor="numToSelect" className="font-bold block mb-2">
            Items to Select
          </label>
          <InputNumber
            inputId="numToSelect"
            value={numToSelect}
            onValueChange={handleInputChange}
            min={1}
            max={1000} 
          />
          <Button label="Select" onClick={handleSubmit} className="p-button-sm" />
        </div>
      </OverlayPanel>
    </div>
  );

  return headerTemplate;
};
