// src/pages/ClientelitePage.tsx
import { useState } from "react";
import { ClienteliteForm } from "../components/ClienteliteForm";
import { ClienteliteList } from "../components/ClienteliteList";

export const ClientelitePage: React.FC = () => {
  const [selectedId, setSelectedId] = useState<number | undefined>();
  const [reloadKey, setReloadKey] = useState<number>(0);

  const handleSaved = () => {
    setSelectedId(undefined);
    setReloadKey(prev => prev + 1);
  };

  return (
    <div className="container mt-4">
      <ClienteliteForm selectedId={selectedId} onSaved={handleSaved} />
      <hr />
      <ClienteliteList key={reloadKey} onEdit={setSelectedId} />
    </div>
  );
};
