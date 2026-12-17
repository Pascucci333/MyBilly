import { Navigate } from 'react-router-dom';
import { useUserStore } from '../stores/userStore';
import { useCatalog } from '../hooks/useCatalog';
import { CatalogSection } from '../components/catalog/CatalogSection';

/** Pagina di gestione del catalogo generi/editori — riservata all'utente Alessio */
export default function CatalogSettingsPage() {
  const currentUser = useUserStore((s) => s.currentUser);
  const {
    genres,
    publishers,
    loading,
    addGenre,
    updateGenre,
    deleteGenre,
    addPublisher,
    updatePublisher,
    deletePublisher,
  } = useCatalog();

  if (currentUser?.id !== 'alessio') {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">Gestione catalogo</h1>
        <p className="text-sm text-foreground/60 mt-1">
          Aggiungi, modifica o elimina i generi e gli editori disponibili nei form di libreria.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <CatalogSection
          title="Generi"
          items={genres}
          loading={loading}
          onAdd={addGenre}
          onUpdate={updateGenre}
          onDelete={deleteGenre}
        />
        <CatalogSection
          title="Editori"
          items={publishers}
          loading={loading}
          onAdd={addPublisher}
          onUpdate={updatePublisher}
          onDelete={deletePublisher}
        />
      </div>
    </div>
  );
}
