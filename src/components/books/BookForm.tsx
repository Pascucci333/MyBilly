import { useState, useEffect } from 'react';
import { BookSearch } from './BookSearch';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Dropdown } from '../ui/Dropdown';
import type { BookSearchResult, Book } from '../../types';
import { LANGUAGES } from '../../utils/constants';

interface BookFormProps {
  initialData?: Partial<Book>;
  onSubmit: (data: Omit<Book, 'id' | 'addedAt' | 'updatedAt' | 'addedBy'>) => void;
  onCancel: () => void;
  submitLabel?: string;
}

export function BookForm({ initialData, onSubmit, onCancel, submitLabel = 'Salva' }: BookFormProps) {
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

  useEffect(() => {
    if (initialData) {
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
    setCoverUrl(result.coverUrl ?? '');
    setIsbn13(result.isbn13 ?? result.isbn10 ?? '');
    if (result.language && LANGUAGES.some((l) => l.code === result.language)) {
      setLanguage(result.language);
    }
  };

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
  };

  const languageOptions = LANGUAGES.map((l) => ({ value: l.code, label: l.label }));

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
        <div className="flex justify-center">
          <img
            src={coverUrl}
            alt="Anteprima copertina"
            className="h-40 rounded-lg shadow-md object-cover"
          />
        </div>
      )}

      <div className="flex gap-3 justify-end pt-2">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Annulla
        </Button>
        <Button type="submit" disabled={!title.trim() || !language}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
