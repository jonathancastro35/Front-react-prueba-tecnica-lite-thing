import { useState } from "react";
import { ProductoliteForm } from "../components/ProductoliteForm";
import { ProductoliteList } from "../components/ProductoliteList";

export const ProductolitePage: React.FC = () => {
  const [selectedId, setSelectedId] = useState<number | undefined>();
  const [reloadKey, setReloadKey] = useState<number>(0);

  const handleSaved = () => {
    setSelectedId(undefined);
    setReloadKey((prev) => prev + 1);
  };

  return (
    <div className="container mt-4">
      <h2>Gestión de Productos</h2>
      <ProductoliteForm selectedId={selectedId} onSaved={handleSaved} />
      <hr />
      <ProductoliteList key={reloadKey} onEdit={setSelectedId} />
    </div>
  );
};
