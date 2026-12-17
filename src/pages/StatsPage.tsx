<<<<<<< HEAD
=======
import { useState } from 'react';
>>>>>>> master
import { useReadingHistory } from '../hooks/useReadingHistory';
import { useBooks } from '../hooks/useBooks';
import { useUserStore } from '../stores/userStore';
import { StatsOverview } from '../components/stats/StatsOverview';
import { MonthlyChart } from '../components/stats/MonthlyChart';
import { DistributionChart } from '../components/stats/DistributionChart';
<<<<<<< HEAD
import { Skeleton } from '../components/ui/Skeleton';
import { BookOpen, Zap } from 'lucide-react';

export default function StatsPage() {
  const currentUser = useUserStore((s) => s.currentUser);
  const { entries, loading: historyLoading } = useReadingHistory(currentUser?.id);
  const { books, loading: booksLoading } = useBooks();
=======
import { BookclubStats } from '../components/stats/BookclubStats';
import { Skeleton } from '../components/ui/Skeleton';
import { BookOpen, Users, Zap } from 'lucide-react';
import { USERS } from '../utils/constants';

export default function StatsPage() {
  const currentUser = useUserStore((s) => s.currentUser);
  const [statsTab, setStatsTab] = useState<'personali' | 'bookclub'>('bookclub');
  const [viewUserId, setViewUserId] = useState(currentUser?.id ?? 'giulia');
  const { entries, loading: historyLoading } = useReadingHistory(viewUserId);
  const { books, loading: booksLoading } = useBooks(currentUser?.id);
>>>>>>> master

  const loading = historyLoading || booksLoading;

  const completed = entries.filter((e) => e.status === 'completato');

  const longestBook = completed.reduce((max, e) => {
    const pages = e.pagesRead ?? e.totalPages ?? 0;
    const maxPages = max ? (max.pagesRead ?? max.totalPages ?? 0) : 0;
    return pages > maxPages ? e : max;
  }, null as typeof entries[0] | null);

  const fastestBook = completed.reduce((fastest, e) => {
    if (!e.startDate || !e.endDate) return fastest;
    const days = Math.max(1, Math.ceil(
      (e.endDate.toDate().getTime() - e.startDate.toDate().getTime()) / (1000 * 60 * 60 * 24)
    ));
    const pagesPerDay = (e.pagesRead ?? e.totalPages ?? 0) / days;

    if (!fastest) return { entry: e, pagesPerDay };
    return pagesPerDay > fastest.pagesPerDay ? { entry: e, pagesPerDay } : fastest;
  }, null as { entry: typeof entries[0]; pagesPerDay: number } | null);

<<<<<<< HEAD
  if (loading) {
    return (
      <div className="space-y-6">
=======
  // Tab toggle (always shown at top)
  const tabBar = (
    <div className="flex items-center gap-2">
      <button
        onClick={() => setStatsTab('bookclub')}
        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
          statsTab === 'bookclub'
            ? 'bg-forest text-white shadow-sm'
            : 'bg-foreground/5 text-foreground/60 hover:bg-foreground/10'
        }`}
      >
        <Users size={14} />
        Bookclub
      </button>
      <button
        onClick={() => setStatsTab('personali')}
        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
          statsTab === 'personali'
            ? 'bg-forest text-white shadow-sm'
            : 'bg-foreground/5 text-foreground/60 hover:bg-foreground/10'
        }`}
      >
        <BookOpen size={14} />
        Personali
      </button>
    </div>
  );

  if (statsTab === 'bookclub') {
    return (
      <div className="space-y-6">
        {tabBar}
        <BookclubStats />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="space-y-6">
        {tabBar}
        <div className="flex items-center gap-2 flex-wrap">
          {USERS.map((u) => (
            <button
              key={u.id}
              onClick={() => setViewUserId(u.id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                viewUserId === u.id
                  ? 'bg-forest text-white shadow-sm'
                  : 'bg-foreground/5 text-foreground/60 hover:bg-foreground/10'
              }`}
            >
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] text-white font-bold"
                style={{ backgroundColor: u.avatarColor }}
              >
                {u.name[0]}
              </div>
              <span className="hidden sm:inline">{u.name}</span>
            </button>
          ))}
        </div>
>>>>>>> master
        <Skeleton className="h-8 w-48" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-24" />)}
        </div>
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (entries.length === 0) {
    return (
<<<<<<< HEAD
      <div>
        <h2 className="font-display text-2xl font-bold text-foreground mb-6">Statistiche</h2>
=======
      <div className="space-y-6">
        {tabBar}
        <div className="flex items-center gap-2 flex-wrap">
          {USERS.map((u) => (
            <button
              key={u.id}
              onClick={() => setViewUserId(u.id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                viewUserId === u.id
                  ? 'bg-forest text-white shadow-sm'
                  : 'bg-foreground/5 text-foreground/60 hover:bg-foreground/10'
              }`}
            >
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] text-white font-bold"
                style={{ backgroundColor: u.avatarColor }}
              >
                {u.name[0]}
              </div>
              <span className="hidden sm:inline">{u.name}</span>
            </button>
          ))}
        </div>
>>>>>>> master
        <div className="text-center py-16">
          <p className="text-4xl mb-4">📊</p>
          <p className="text-foreground/60 font-medium">Nessun dato disponibile</p>
          <p className="text-foreground/40 text-sm mt-1">Inizia a tracciare le tue letture per vedere le statistiche!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
<<<<<<< HEAD
      <h2 className="font-display text-2xl font-bold text-foreground">Statistiche</h2>
=======
      {tabBar}

      {/* User picker for personal stats */}
      <div className="flex items-center gap-2 flex-wrap">
        {USERS.map((u) => (
          <button
            key={u.id}
            onClick={() => setViewUserId(u.id)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              viewUserId === u.id
                ? 'bg-forest text-white shadow-sm'
                : 'bg-foreground/5 text-foreground/60 hover:bg-foreground/10'
            }`}
          >
            <div
              className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] text-white font-bold"
              style={{ backgroundColor: u.avatarColor }}
            >
              {u.name[0]}
            </div>
            <span className="hidden sm:inline">{u.name}</span>
          </button>
        ))}
      </div>
>>>>>>> master

      <StatsOverview entries={entries} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <MonthlyChart entries={entries} type="books" />
        <MonthlyChart entries={entries} type="pages" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <DistributionChart entries={entries} type="status" />
        <DistributionChart entries={entries} type="language" books={books} />
      </div>

      {(longestBook || fastestBook) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {longestBook && (
            <div className="bg-surface rounded-2xl border border-foreground/5 p-4">
              <div className="flex items-center gap-2 mb-3">
                <BookOpen size={16} className="text-forest" />
                <h3 className="text-sm font-medium text-foreground/70">Libro più lungo</h3>
              </div>
              <p className="font-medium text-foreground">{longestBook.bookTitle}</p>
              <p className="text-sm text-foreground/50">
                {(longestBook.pagesRead ?? longestBook.totalPages ?? 0).toLocaleString('it-IT')} pagine
              </p>
            </div>
          )}
          {fastestBook && (
            <div className="bg-surface rounded-2xl border border-foreground/5 p-4">
              <div className="flex items-center gap-2 mb-3">
                <Zap size={16} className="text-gold" />
                <h3 className="text-sm font-medium text-foreground/70">Libro più veloce</h3>
              </div>
              <p className="font-medium text-foreground">{fastestBook.entry.bookTitle}</p>
              <p className="text-sm text-foreground/50">
                {Math.round(fastestBook.pagesPerDay)} pagine/giorno
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
