import { useState } from "react";
import { EmpresaForm } from "../components/EmpresaForm";
import { EmpresaList } from "../components/EmpresaList";

export const EmpresaPage: React.FC = () => {
  const [selectedNit, setSelectedNit] = useState<number | undefined>(); // ID para editar
  const [reloadKey, setReloadKey] = useState<number>(0);               // Refrescar lista

  // Se ejecuta cuando se guarda o actualiza una empresa
  const handleSaved = () => {
    setSelectedNit(undefined);          // Quitar selección de edición
    setReloadKey((prev) => prev + 1);   // Forzar refrescar EmpresaList
  };

  return (
    <div className="container mt-4">
      <EmpresaForm selectedNit={selectedNit} onSaved={handleSaved} />

      <hr />

      <EmpresaList key={reloadKey} onEdit={setSelectedNit} />
    </div>
  );
};

