import type { ReadingEntry } from '../../types';
import { BookOpen, FileText, Clock, TrendingUp } from 'lucide-react';
import { formatMinutesToHours } from '../../utils/formatters';

interface StatsOverviewProps {
  entries: ReadingEntry[];
}

export function StatsOverview({ entries }: StatsOverviewProps) {
  const completed = entries.filter((e) => e.status === 'completato');
  const totalPages = completed.reduce((sum, e) => sum + (e.pagesRead ?? e.totalPages ?? 0), 0);
  const totalMinutes = entries.reduce((sum, e) => sum + (e.minutesRead ?? 0), 0);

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
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-surface rounded-2xl border border-foreground/5 p-4">
          <stat.icon size={20} className={`${stat.color} mb-2`} />
          <p className="text-2xl font-display font-bold text-foreground">{stat.value}</p>
          <p className="text-xs text-foreground/50 mt-0.5">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
