import { useState, useEffect } from 'react';
<<<<<<< HEAD
import { BookSearch } from './BookSearch';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Dropdown } from '../ui/Dropdown';
import type { BookSearchResult, Book } from '../../types';
import { LANGUAGES } from '../../utils/constants';
=======
import { BookOpen, Layers } from 'lucide-react';
import { BookSearch } from './BookSearch';
import { ComicVolumeEditor } from './ComicVolumeEditor';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Dropdown } from '../ui/Dropdown';
import { SearchableDropdown } from '../ui/SearchableDropdown';
import type { BookSearchResult, Book, ComicVolume } from '../../types';
import { LANGUAGES, SERIES_STATUS_OPTIONS } from '../../utils/constants';
import { GENRE_NORMALIZATION, PUBLISHER_NORMALIZATION } from '../../utils/genrePublisherData';
import { useCatalog } from '../../hooks/useCatalog';
>>>>>>> master

interface BookFormProps {
  initialData?: Partial<Book>;
  onSubmit: (data: Omit<Book, 'id' | 'addedAt' | 'updatedAt' | 'addedBy'>) => void;
  onCancel: () => void;
  submitLabel?: string;
}

export function BookForm({ initialData, onSubmit, onCancel, submitLabel = 'Salva' }: BookFormProps) {
<<<<<<< HEAD
=======
  // Tipo: libro o fumetto
  const [itemType, setItemType] = useState<'book' | 'comic'>(initialData?.type ?? 'book');

  // Campi comuni
>>>>>>> master
  const [title, setTitle] = useState(initialData?.title ?? '');
  const [authors, setAuthors] = useState(initialData?.authors?.join(', ') ?? '');
  const [publisher, setPublisher] = useState(initialData?.publisher ?? '');
  const [publishDate, setPublishDate] = useState(initialData?.publishDate ?? '');
  const [isbn13, setIsbn13] = useState(initialData?.isbn13 ?? '');
  const [language, setLanguage] = useState(initialData?.language ?? '');
  const [pageCount, setPageCount] = useState(initialData?.pageCount?.toString() ?? '');
  const [coverUrl, setCoverUrl] = useState(initialData?.coverUrl ?? '');
  const [openLibraryKey, setOpenLibraryKey] = useState(initialData?.openLibraryKey ?? '');
  const [subjects, setSubjects] = useState(initialData?.subjects?.join(', ') ?? '');

<<<<<<< HEAD
  useEffect(() => {
    if (initialData) {
=======
  // Campi specifici per fumetti/serie
  const [seriesTitle, setSeriesTitle] = useState(initialData?.seriesTitle ?? '');
  const [seriesStatus, setSeriesStatus] = useState<NonNullable<Book['seriesStatus']>>(initialData?.seriesStatus ?? 'in_corso');
  const [totalVolumes, setTotalVolumes] = useState(initialData?.totalVolumes?.toString() ?? '');
  const [volumes, setVolumes] = useState<ComicVolume[]>(initialData?.volumes ?? []);

  // Generi ed editori sono gestiti da Alessio in "/catalogo" e vivono su Firestore
  const { genres, publishers } = useCatalog();
  const genreOptions = genres.map((g) => ({ value: g.name, label: g.name }));
  const publisherOptions = publishers.map((p) => ({ value: p.name, label: p.name }));

  /** Normalize a raw subject string to one of our catalog genres */
  const normalizeGenre = (raw: string): string => {
    const lower = raw.trim().toLowerCase();
    if (GENRE_NORMALIZATION[lower]) return GENRE_NORMALIZATION[lower];
    // Check if it directly matches a genre (case-insensitive)
    const match = genres.find((g) => g.name.toLowerCase() === lower);
    return match?.name ?? raw;
  };

  /** Normalize a raw publisher to one of our catalog publishers */
  const normalizePublisher = (raw: string): string => {
    const lower = raw.trim().toLowerCase();
    if (PUBLISHER_NORMALIZATION[lower]) return PUBLISHER_NORMALIZATION[lower];
    const match = publishers.find((p) => p.name.toLowerCase() === lower);
    return match?.name ?? raw;
  };

  useEffect(() => {
    if (initialData) {
      setItemType(initialData.type ?? 'book');
>>>>>>> master
      setTitle(initialData.title ?? '');
      setAuthors(initialData.authors?.join(', ') ?? '');
      setPublisher(initialData.publisher ?? '');
      setPublishDate(initialData.publishDate ?? '');
      setIsbn13(initialData.isbn13 ?? '');
      setLanguage(initialData.language ?? '');
      setPageCount(initialData.pageCount?.toString() ?? '');
      setCoverUrl(initialData.coverUrl ?? '');
      setOpenLibraryKey(initialData.openLibraryKey ?? '');
      setSubjects(initialData.subjects?.join(', ') ?? '');
<<<<<<< HEAD
    }
  }, [initialData]);

  const handleBookSelect = (result: BookSearchResult) => {
    setTitle(result.title);
    setAuthors(result.authors?.join(', ') ?? '');
    setPublisher(result.publisher ?? '');
    setPublishDate(result.publishDate ?? '');
    setPageCount(result.pageCount?.toString() ?? '');
    setOpenLibraryKey(result.openLibraryKey ?? '');
    setSubjects(result.subjects?.join(', ') ?? '');
=======
      setSeriesTitle(initialData.seriesTitle ?? '');
      setSeriesStatus(initialData.seriesStatus ?? 'in_corso');
      setTotalVolumes(initialData.totalVolumes?.toString() ?? '');
      setVolumes(initialData.volumes ?? []);
    }
  }, [initialData]);

  const handleSeriesStatusChange = (value: string) => {
    const status = value as NonNullable<Book['seriesStatus']>;
    setSeriesStatus(status);
    if (status === 'volume_singolo' && volumes.length > 1) {
      setVolumes(volumes.slice(0, 1));
    }
  };

  const handleBookSelect = (result: BookSearchResult) => {
    setTitle(result.title);
    setAuthors(result.authors?.join(', ') ?? '');
    setPublisher(result.publisher ? normalizePublisher(result.publisher) : '');
    setPublishDate(result.publishDate ?? '');
    setPageCount(result.pageCount?.toString() ?? '');
    setOpenLibraryKey(result.openLibraryKey ?? '');
    // Normalize subjects to predefined genres
    if (result.subjects?.length) {
      const normalized = [...new Set(result.subjects.map(normalizeGenre))];
      const predefined = normalized.filter((g) => genres.some((genre) => genre.name === g));
      setSubjects(predefined.length > 0 ? predefined.join(', ') : normalized.slice(0, 3).join(', '));
    } else {
      setSubjects('');
    }
>>>>>>> master
    setCoverUrl(result.coverUrl ?? '');
    setIsbn13(result.isbn13 ?? result.isbn10 ?? '');
    if (result.language && LANGUAGES.some((l) => l.code === result.language)) {
      setLanguage(result.language);
    }
  };

<<<<<<< HEAD
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !language) return;

    onSubmit({
      title: title.trim(),
      authors: authors.split(',').map((a) => a.trim()).filter(Boolean),
      publisher: publisher.trim() || undefined,
      publishDate: publishDate.trim() || undefined,
      isbn13: isbn13.trim() || undefined,
      language,
      pageCount: pageCount ? parseInt(pageCount) : undefined,
      coverUrl: coverUrl.trim() || undefined,
      openLibraryKey: openLibraryKey || undefined,
      subjects: subjects.split(',').map((s) => s.trim()).filter(Boolean),
    });
=======
  const handleComicBookSelect = (result: BookSearchResult) => {
    if (!seriesTitle) setSeriesTitle(result.title);
    if (!authors && result.authors?.length) setAuthors(result.authors.join(', '));
    if (!publisher && result.publisher) setPublisher(normalizePublisher(result.publisher));
    if (!language && result.language) setLanguage(result.language);
    if (!coverUrl && result.coverUrl) setCoverUrl(result.coverUrl);
    if (!subjects && result.subjects?.length) {
      const normalized = [...new Set(result.subjects.map(normalizeGenre))];
      const predefined = normalized.filter((g) => genres.some((genre) => genre.name === g));
      setSubjects(predefined.length > 0 ? predefined.join(', ') : normalized.slice(0, 3).join(', '));
    }
  };

  const generateVolumes = () => {
    // Genera range di volumi vuoti
    const fromVol = 1;
    const toVol = seriesStatus === 'volume_singolo' ? 1 : (parseInt(totalVolumes) || 1);
    const newVolumes: ComicVolume[] = [];
    for (let i = fromVol; i <= toVol; i++) {
      newVolumes.push({ volumeNumber: i });
    }
    setVolumes(newVolumes);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (itemType === 'comic') {
      // Fumetto: seriesTitle obbligatorio, almeno 1 volume
      if (!seriesTitle.trim() || volumes.length === 0 || !language) return;

      onSubmit({
        type: 'comic',
        title: seriesTitle.trim(), // Il titolo principale è il nome della serie
        seriesTitle: seriesTitle.trim(),
        seriesStatus,
        authors: authors.split(',').map((a) => a.trim()).filter(Boolean),
        publisher: publisher.trim() || undefined,
        language,
        subjects: subjects.split(',').map((s) => s.trim()).filter(Boolean),
        volumes,
        totalVolumes: totalVolumes ? parseInt(totalVolumes) : undefined,
        coverUrl: volumes[0]?.coverUrl ?? (coverUrl.trim() || undefined),
      });
    } else {
      // Libro: comportamento originale
      if (!title.trim() || !language) return;

      onSubmit({
        type: 'book',
        title: title.trim(),
        authors: authors.split(',').map((a) => a.trim()).filter(Boolean),
        publisher: publisher.trim() || undefined,
        publishDate: publishDate.trim() || undefined,
        isbn13: isbn13.trim() || undefined,
        language,
        pageCount: pageCount ? parseInt(pageCount) : undefined,
        coverUrl: coverUrl.trim() || undefined,
        openLibraryKey: openLibraryKey || undefined,
        subjects: subjects.split(',').map((s) => s.trim()).filter(Boolean),
      });
    }
>>>>>>> master
  };

  const languageOptions = LANGUAGES.map((l) => ({ value: l.code, label: l.label }));

<<<<<<< HEAD
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {!initialData && (
        <div className="bg-foreground/3 rounded-2xl p-4">
          <p className="text-sm font-medium text-foreground/70 mb-3">Cerca libro</p>
          <BookSearch onSelect={handleBookSelect} />
        </div>
      )}

      <div className="space-y-4">
        <Input
          label="Titolo *"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Il nome del libro"
          required
        />
        <Input
          label="Autori"
          value={authors}
          onChange={(e) => setAuthors(e.target.value)}
          placeholder="Separati da virgola"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Editore"
            value={publisher}
            onChange={(e) => setPublisher(e.target.value)}
          />
          <Input
            label="Anno di pubblicazione"
            value={publishDate}
            onChange={(e) => setPublishDate(e.target.value)}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="ISBN"
            value={isbn13}
            onChange={(e) => setIsbn13(e.target.value)}
          />
          <Input
            label="Numero pagine"
            type="number"
            value={pageCount}
            onChange={(e) => setPageCount(e.target.value)}
          />
        </div>
        <Dropdown
          label="Lingua *"
          options={languageOptions}
          value={language}
          onChange={setLanguage}
          placeholder="Seleziona lingua"
        />
        <Input
          label="URL Copertina"
          value={coverUrl}
          onChange={(e) => setCoverUrl(e.target.value)}
          placeholder="https://..."
        />
        <Input
          label="Argomenti"
          value={subjects}
          onChange={(e) => setSubjects(e.target.value)}
          placeholder="Separati da virgola"
        />
      </div>

      {coverUrl && (
=======
  const typeBtn = (type: 'book' | 'comic') => {
    const isActive = itemType === type;
    return `flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${
      isActive
        ? 'bg-forest text-white shadow-md shadow-forest/20'
        : 'bg-foreground/5 text-foreground/60 hover:bg-foreground/10'
    }`;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Selettore tipo (solo in aggiunta, non in edit) */}
      {!initialData && (
        <>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setItemType('book')}
              className={typeBtn('book')}
            >
              <BookOpen size={18} />
              Libro
            </button>
            <button
              type="button"
              onClick={() => setItemType('comic')}
              className={typeBtn('comic')}
            >
              <Layers size={18} />
              Fumetto / Serie
            </button>
          </div>

          {itemType === 'book' && (
            <div className="bg-foreground/3 rounded-2xl p-4">
              <p className="text-sm font-medium text-foreground/70 mb-3">Cerca libro</p>
              <BookSearch onSelect={handleBookSelect} />
            </div>
          )}
          {itemType === 'comic' && (
            <div className="bg-foreground/3 rounded-2xl p-4">
              <p className="text-sm font-medium text-foreground/70 mb-3">Cerca serie (autocompletamento)</p>
              <BookSearch onSelect={handleComicBookSelect} />
            </div>
          )}
        </>
      )}

      <div className="space-y-4">
        {itemType === 'comic' ? (
          /* ========== FORM FUMETTO ========== */
          <>
            <Input
              label="Nome della serie *"
              value={seriesTitle}
              onChange={(e) => setSeriesTitle(e.target.value)}
              placeholder="Es: One Piece, Naruto, Spider-Man..."
              required
            />
            <Input
              label="Autori"
              value={authors}
              onChange={(e) => setAuthors(e.target.value)}
              placeholder="Separati da virgola"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SearchableDropdown
                label="Editore"
                options={publisherOptions}
                value={publisher}
                onChange={setPublisher}
                placeholder="Cerca editore..."
              />
              <Dropdown
                label="Lingua *"
                options={languageOptions}
                value={language}
                onChange={setLanguage}
                placeholder="Seleziona lingua"
              />
            </div>

            <Dropdown
              label="Stato della serie"
              options={[...SERIES_STATUS_OPTIONS]}
              value={seriesStatus}
              onChange={handleSeriesStatusChange}
            />

            {/* Genera volumi in range (non per i volumi singoli) */}
            {seriesStatus !== 'volume_singolo' && (
              <div className="bg-foreground/3 rounded-xl p-4 space-y-3">
                <p className="text-sm font-medium text-foreground/70">Genera volumi in blocco</p>
                <div className="flex gap-3 items-end">
                  <Input
                    label="Numero totale volumi da aggiungere"
                    type="number"
                    value={totalVolumes}
                    onChange={(e) => setTotalVolumes(e.target.value)}
                    placeholder="Es: 12"
                    min="1"
                  />
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={generateVolumes}
                    disabled={!totalVolumes || parseInt(totalVolumes) < 1}
                  >
                    Genera
                  </Button>
                </div>
                <p className="text-xs text-foreground/50">
                  Utile per creare tanti volumi in una volta. Per aggiungerne uno solo, usa
                  direttamente "Aggiungi volume" qui sotto: non serve passare da qui.
                </p>
              </div>
            )}

            {/* Editor volumi */}
            <ComicVolumeEditor
              volumes={volumes}
              onChange={setVolumes}
              seriesTitle={seriesTitle}
              maxVolumes={seriesStatus === 'volume_singolo' ? 1 : undefined}
            />

            <SearchableDropdown
              label="Genere"
              options={genreOptions}
              value={subjects.split(',')[0]?.trim() ?? ''}
              onChange={(v) => setSubjects(v)}
              placeholder="Cerca genere..."
            />
          </>
        ) : (
          /* ========== FORM LIBRO ========== */
          <>
            <Input
              label="Titolo *"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Il nome del libro"
              required
            />
            <Input
              label="Autori"
              value={authors}
              onChange={(e) => setAuthors(e.target.value)}
              placeholder="Separati da virgola"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SearchableDropdown
                label="Editore"
                options={publisherOptions}
                value={publisher}
                onChange={setPublisher}
                placeholder="Cerca editore..."
              />
              <Input
                label="Anno di pubblicazione"
                value={publishDate}
                onChange={(e) => setPublishDate(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Input
                  label="ISBN"
                  value={isbn13}
                  onChange={(e) => setIsbn13(e.target.value)}
                />
              </div>
              <Input
                label="Numero pagine"
                type="number"
                value={pageCount}
                onChange={(e) => setPageCount(e.target.value)}
              />
            </div>
            <Dropdown
              label="Lingua *"
              options={languageOptions}
              value={language}
              onChange={setLanguage}
              placeholder="Seleziona lingua"
            />
            <Input
              label="URL Copertina"
              value={coverUrl}
              onChange={(e) => setCoverUrl(e.target.value)}
              placeholder="https://..."
            />
            <SearchableDropdown
              label="Genere"
              options={genreOptions}
              value={subjects.split(',')[0]?.trim() ?? ''}
              onChange={(v) => setSubjects(v)}
              placeholder="Cerca genere..."
            />
          </>
        )}
      </div>

      {/* Anteprima copertina (solo per libri singoli) */}
      {itemType === 'book' && coverUrl && (
>>>>>>> master
        <div className="flex justify-center">
          <img
            src={coverUrl}
            alt="Anteprima copertina"
            className="h-40 rounded-lg shadow-md object-cover"
          />
        </div>
      )}

<<<<<<< HEAD
=======
      {/* Bottoni */}
>>>>>>> master
      <div className="flex gap-3 justify-end pt-2">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Annulla
        </Button>
<<<<<<< HEAD
        <Button type="submit" disabled={!title.trim() || !language}>
=======
        <Button
          type="submit"
          disabled={
            itemType === 'comic'
              ? !seriesTitle.trim() || volumes.length === 0 || !language
              : !title.trim() || !language
          }
        >
>>>>>>> master
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
