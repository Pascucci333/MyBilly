import type { ReadingEntry } from '../../types';
<<<<<<< HEAD
import { BookOpen, FileText, Clock, TrendingUp } from 'lucide-react';
=======
import { BookOpen, FileText, Clock, TrendingUp, Star, Target, Timer, CalendarDays } from 'lucide-react';
>>>>>>> master
import { formatMinutesToHours } from '../../utils/formatters';

interface StatsOverviewProps {
  entries: ReadingEntry[];
}

export function StatsOverview({ entries }: StatsOverviewProps) {
  const completed = entries.filter((e) => e.status === 'completato');
<<<<<<< HEAD
  const totalPages = completed.reduce((sum, e) => sum + (e.pagesRead ?? e.totalPages ?? 0), 0);
  const totalMinutes = entries.reduce((sum, e) => sum + (e.minutesRead ?? 0), 0);
=======
  const abandoned = entries.filter((e) => e.status === 'abbandonato');
  const totalPages = completed.reduce((sum, e) => sum + (e.pagesRead ?? e.totalPages ?? 0), 0);
  const totalMinutes = entries.reduce((sum, e) => sum + (e.minutesRead ?? 0), 0);
  const ratings = entries.map((entry) => entry.rating).filter((rating): rating is number => !!rating && rating > 0);
  const averageRating = ratings.length > 0
    ? ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length
    : 0;
  const closedEntries = completed.length + abandoned.length;
  const completionRate = closedEntries > 0 ? Math.round((completed.length / closedEntries) * 100) : 0;
  const completedDurations = completed.flatMap((entry) => {
    if (!entry.startDate || !entry.endDate) return [];
    const duration = Math.ceil(
      (entry.endDate.toDate().getTime() - entry.startDate.toDate().getTime()) / 86_400_000
    );
    return [Math.max(1, duration)];
  });
  const averageCompletionDays = completedDurations.length > 0
    ? Math.round(completedDurations.reduce((sum, days) => sum + days, 0) / completedDurations.length)
    : 0;
  const activeMonths = new Set(
    completed.flatMap((entry) => {
      const date = entry.endDate?.toDate();
      return date ? [`${date.getFullYear()}-${date.getMonth()}`] : [];
    })
  ).size;
>>>>>>> master

  const daysReading = completed.reduce((sum, e) => {
    if (e.startDate && e.endDate) {
      const days = Math.max(1, Math.ceil(
        (e.endDate.toDate().getTime() - e.startDate.toDate().getTime()) / (1000 * 60 * 60 * 24)
      ));
      return sum + days;
    }
    return sum;
  }, 0);

  const avgPagesPerDay = daysReading > 0 ? Math.round(totalPages / daysReading) : 0;

  const stats = [
    { icon: BookOpen, label: 'Libri completati', value: completed.length.toString(), color: 'text-forest' },
    { icon: FileText, label: 'Pagine totali', value: totalPages.toLocaleString('it-IT'), color: 'text-gold' },
    { icon: Clock, label: 'Tempo di lettura', value: formatMinutesToHours(totalMinutes), color: 'text-blue-500' },
    { icon: TrendingUp, label: 'Media pagine/giorno', value: avgPagesPerDay.toString(), color: 'text-emerald-500' },
<<<<<<< HEAD
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-surface rounded-2xl border border-foreground/5 p-4">
          <stat.icon size={20} className={`${stat.color} mb-2`} />
          <p className="text-2xl font-display font-bold text-foreground">{stat.value}</p>
          <p className="text-xs text-foreground/50 mt-0.5">{stat.label}</p>
=======
    { icon: Star, label: 'Voto medio personale', value: averageRating > 0 ? `${averageRating.toFixed(1)}/5` : '—', color: 'text-gold' },
    { icon: Target, label: 'Tasso di completamento', value: `${completionRate}%`, color: 'text-forest' },
    { icon: Timer, label: 'Durata media lettura', value: averageCompletionDays > 0 ? `${averageCompletionDays} gg` : '—', color: 'text-blue-500' },
    { icon: CalendarDays, label: 'Mesi con libri conclusi', value: activeMonths.toString(), color: 'text-emerald-500' },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-surface rounded-2xl border border-foreground/5 p-4 hover-lift">
          <stat.icon size={20} className={`${stat.color} mb-2`} />
          <p className="text-2xl font-display font-bold text-foreground">{stat.value}</p>
          <p className="text-xs text-foreground/55 mt-0.5 leading-tight">{stat.label}</p>
>>>>>>> master
        </div>
      ))}
    </div>
  );
}
