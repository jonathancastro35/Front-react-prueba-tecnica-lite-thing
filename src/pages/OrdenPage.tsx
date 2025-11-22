import { useState } from "react";
import { OrdenList } from "../components/OrdenList";
import { OrdenForm } from "../components/OrdenForm";

export const OrdenPage = () => {
  const [selectedId, setSelectedId] = useState<number | undefined>(undefined);
  const [reload, setReload] = useState(false); // <--- nuevo estado

  const handleSaved = () => {
    setSelectedId(undefined); 
    setReload(prev => !prev); // <--- disparar recarga
  };

  return (
    <div className="container mt-4">
      <h2>Gestión de Órdenes</h2>

      <OrdenForm selectedId={selectedId} onSaved={handleSaved} />

      <hr />

      <OrdenList onEdit={(id) => setSelectedId(id)} reload={reload} /> {/* <--- pasar prop */}
    </div>
  );
};
