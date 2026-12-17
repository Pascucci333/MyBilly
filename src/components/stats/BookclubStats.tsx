import { useMemo } from 'react';
import { useBookclub } from '../../hooks/useBookclub';
import { BOOKCLUB_RATING_CATEGORIES, USERS } from '../../utils/constants';
import { BookOpen, CheckCircle2, Users, Crown, BookX, Sparkles, Star, Activity, Timer, Target, Scale } from 'lucide-react';
import { Skeleton } from '../ui/Skeleton';
import type { BookclubMemberStatus } from '../../types';

const STATUS_LABEL: Record<BookclubMemberStatus, string> = {
  non_iniziato: 'Non iniziato',
  in_lettura: 'In lettura',
  completato: 'Completato',
  abbandonato: 'Abbandonato',
};

function memberRatingAvg(ratings?: Record<string, number>): number | null {
  if (!ratings) return null;
  const vals = BOOKCLUB_RATING_CATEGORIES
    .map((c) => ratings[c.key])
    .filter((v): v is number => v != null && v >= 0);
  if (vals.length === 0) return null;
  return vals.reduce((a, b) => a + b, 0) / vals.length;
}

function entryBookAvg(memberVotes: { ratings?: Record<string, number> }[]): number | null {
  const avgs = memberVotes.map((v) => memberRatingAvg(v.ratings)).filter((v): v is number => v !== null);
  if (avgs.length === 0) return null;
  return avgs.reduce((a, b) => a + b, 0) / avgs.length;
}

function entryRatingSpread(memberVotes: { ratings?: Record<string, number> }[]): number | null {
  const averages = memberVotes
    .map((vote) => memberRatingAvg(vote.ratings))
    .filter((value): value is number => value !== null);
  if (averages.length < 2) return null;
  const mean = averages.reduce((sum, value) => sum + value, 0) / averages.length;
  const variance = averages.reduce((sum, value) => sum + ((value - mean) ** 2), 0) / averages.length;
  return Math.sqrt(variance);
}

function StarDisplay({ value }: { value: number }) {
  return (
    <span className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => {
        const isFull = value >= n;
        const isHalf = !isFull && value >= n - 0.5;
        return (
          <span key={n} className="relative w-4 h-4 inline-flex items-center justify-center">
            {isFull ? (
              <Star size={16} className="fill-gold text-gold" />
            ) : isHalf ? (
              <>
                <Star size={16} className="fill-none text-foreground/20" />
                <span className="absolute inset-0 overflow-hidden" style={{ width: '50%' }}>
                  <Star size={16} className="fill-gold text-gold" />
                </span>
              </>
            ) : (
              <Star size={16} className="fill-none text-foreground/20" />
            )}
          </span>
        );
      })}
    </span>
  );
}

export function BookclubStats() {
  const { entries, loading } = useBookclub();

  const stats = useMemo(() => {
    const totalBooks = entries.length;

    const fullyCompleted = entries.filter((e) =>
      e.memberVotes.length > 0 && e.memberVotes.every((v) => v.status === 'completato')
    ).length;

    const inProgress = entries.filter((e) =>
      e.memberVotes.some((v) => v.status === 'in_lettura')
    ).length;

    const totalAbandoned = entries.reduce(
      (sum, e) => sum + e.memberVotes.filter((v) => v.status === 'abbandonato').length,
      0
    );

    // Picker rankings (chi sceglie di più)
    const pickerCounts = new Map<string, number>();
    entries.forEach((e) => {
      pickerCounts.set(e.chosenBy, (pickerCounts.get(e.chosenBy) ?? 0) + 1);
    });
    const topPicker = [...pickerCounts.entries()].sort((a, b) => b[1] - a[1])[0];

    // Per-member completion stats
    const memberStats = USERS.map((user) => {
      const myVotes = entries
        .map((e) => e.memberVotes.find((v) => v.userId === user.id))
        .filter((v): v is NonNullable<typeof v> => !!v);
      const completed = myVotes.filter((v) => v.status === 'completato').length;
      const reading = myVotes.filter((v) => v.status === 'in_lettura').length;
      const abandoned = myVotes.filter((v) => v.status === 'abbandonato').length;
      const notStarted = myVotes.filter((v) => v.status === 'non_iniziato').length;
      const participated = myVotes.length;
      const rate = participated > 0 ? Math.round((completed / participated) * 100) : 0;
      return { user, completed, reading, abandoned, notStarted, participated, rate };
    });

    const topReader = [...memberStats].sort((a, b) => b.completed - a.completed)[0];

    // Most-completed book (libro più amato — più membri lo hanno completato)
    const mostCompletedBook = entries.reduce(
      (best, e) => {
        const count = e.memberVotes.filter((v) => v.status === 'completato').length;
        return count > best.count ? { entry: e, count } : best;
      },
      { entry: null as typeof entries[0] | null, count: 0 }
    );

    // Most abandoned book
    const mostAbandonedBook = entries.reduce(
      (worst, e) => {
        const count = e.memberVotes.filter((v) => v.status === 'abbandonato').length;
        return count > worst.count ? { entry: e, count } : worst;
      },
      { entry: null as typeof entries[0] | null, count: 0 }
    );

    // ── Rating stats ────────────────────────────────────────────────────────
    // Per-entry average rating
    const entryRatings = entries.map((e) => ({
      entry: e,
      avg: entryBookAvg(e.memberVotes),
      spread: entryRatingSpread(e.memberVotes),
    }));

    const topRatedBook = [...entryRatings]
      .filter((r) => r.avg !== null)
      .sort((a, b) => b.avg! - a.avg!)[0] ?? null;

    const worstRatedBook = [...entryRatings]
      .filter((r) => r.avg !== null)
      .sort((a, b) => a.avg! - b.avg!)[0] ?? null;

    const consensusBook = [...entryRatings]
      .filter((rating) => rating.avg !== null && rating.spread !== null)
      .sort((a, b) => a.spread! - b.spread!)[0] ?? null;

    const divisiveBook = [...entryRatings]
      .filter((rating) => rating.avg !== null && rating.spread !== null && rating.spread > 0)
      .sort((a, b) => b.spread! - a.spread!)[0] ?? null;

    const overallAvgRating = (() => {
      const valid = entryRatings.filter((r) => r.avg !== null).map((r) => r.avg!);
      return valid.length > 0 ? valid.reduce((a, b) => a + b, 0) / valid.length : null;
    })();

    // Per-member average rating
    const memberRatingStats = USERS.map((user) => {
      const allVals: number[] = [];
      entries.forEach((e) => {
        const vote = e.memberVotes.find((v) => v.userId === user.id);
        if (!vote?.ratings) return;
        BOOKCLUB_RATING_CATEGORIES.forEach((cat) => {
          const v = vote.ratings![cat.key];
          if (v != null && v >= 0) allVals.push(v);
        });
      });
      const avg = allVals.length > 0 ? allVals.reduce((a, b) => a + b, 0) / allVals.length : null;
      const voted = new Set(
        entries.filter((e) => e.memberVotes.find((v) => v.userId === user.id && v.ratings && Object.values(v.ratings).some((r) => r >= 0)))
      ).size;
      return { user, avg, voted };
    });

    const topVoter = [...memberRatingStats]
      .filter((m) => m.avg !== null)
      .sort((a, b) => b.avg! - a.avg!)[0] ?? null;

    // Category averages
    const categoryAvgs = BOOKCLUB_RATING_CATEGORIES.map((cat) => {
      const vals: number[] = [];
      entries.forEach((e) => {
        e.memberVotes.forEach((v) => {
          const val = v.ratings?.[cat.key];
          if (val != null && val >= 0) vals.push(val);
        });
      });
      return {
        key: cat.key,
        label: cat.label,
        avg: vals.length > 0 ? vals.reduce((a, b) => a + b, 0) / vals.length : null,
      };
    }).filter((c) => c.avg !== null).sort((a, b) => b.avg! - a.avg!);

    const totalParticipantSlots = entries.reduce((sum, entry) => sum + entry.memberVotes.length, 0);
    const avgParticipants = totalBooks > 0 ? totalParticipantSlots / totalBooks : 0;
    const activeMembers = new Set(
      entries.flatMap((entry) => entry.memberVotes.map((vote) => vote.userId))
    ).size;
    const ratedSlots = entries.reduce(
      (sum, entry) => sum + entry.memberVotes.reduce(
        (memberSum, vote) => memberSum + BOOKCLUB_RATING_CATEGORIES.filter(
          (category) => (vote.ratings?.[category.key] ?? -1) >= 0
        ).length,
        0
      ),
      0
    );
    const possibleRatingSlots = totalParticipantSlots * BOOKCLUB_RATING_CATEGORIES.length;
    const ratingCoverage = possibleRatingSlots > 0
      ? Math.round((ratedSlots / possibleRatingSlots) * 100)
      : 0;
    const clubDurations = entries.flatMap((entry) => {
      if (!entry.startDate || !entry.endDate) return [];
      return [Math.max(1, Math.ceil(
        (entry.endDate.toDate().getTime() - entry.startDate.toDate().getTime()) / 86_400_000
      ))];
    });
    const averageClubDuration = clubDurations.length > 0
      ? Math.round(clubDurations.reduce((sum, days) => sum + days, 0) / clubDurations.length)
      : 0;

    return {
      totalBooks,
      fullyCompleted,
      inProgress,
      totalAbandoned,
      topPicker,
      memberStats,
      topReader,
      mostCompletedBook,
      mostAbandonedBook,
      topRatedBook,
      worstRatedBook,
      overallAvgRating,
      memberRatingStats,
      topVoter,
      categoryAvgs,
      consensusBook,
      divisiveBook,
      avgParticipants,
      activeMembers,
      ratingCoverage,
      averageClubDuration,
    };
  }, [entries]);

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-48" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-24" />)}
        </div>
      </div>
    );
  }

  if (stats.totalBooks === 0) {
    return (
      <section className="bg-surface rounded-2xl border border-foreground/5 p-6">
        <h3 className="font-display text-xl font-bold text-foreground mb-2 flex items-center gap-2">
          <Users size={20} className="text-forest" /> Bookclub
        </h3>
        <p className="text-foreground/50 text-sm">Nessun libro nel Bookclub. Aggiungine uno per vedere le statistiche!</p>
      </section>
    );
  }

  const topPickerUser = stats.topPicker
    ? USERS.find((u) => u.id === stats.topPicker![0])
    : null;

  return (
    <section className="space-y-4">
      <h3 className="font-display text-xl font-bold text-foreground flex items-center gap-2">
        <Users size={20} className="text-forest" /> Bookclub
      </h3>

      {/* Top-line metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <MetricCard
          icon={<BookOpen size={16} className="text-forest" />}
          label="Libri nel club"
          value={stats.totalBooks}
        />
        <MetricCard
          icon={<CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400" />}
          label="Completati da tutti"
          value={stats.fullyCompleted}
        />
        <MetricCard
          icon={<Sparkles size={16} className="text-blue-600 dark:text-blue-400" />}
          label="In lettura"
          value={stats.inProgress}
        />
        <MetricCard
          icon={<BookX size={16} className="text-red-500" />}
          label="Abbandoni totali"
          value={stats.totalAbandoned}
        />
        <MetricCard
          icon={<Users size={16} className="text-forest" />}
          label="Partecipanti medi"
          value={`${stats.avgParticipants.toFixed(1)}/${USERS.length}`}
        />
        <MetricCard
          icon={<Activity size={16} className="text-blue-500" />}
          label="Membri attivi"
          value={stats.activeMembers}
        />
        <MetricCard
          icon={<Target size={16} className="text-emerald-500" />}
          label="Copertura voti"
          value={`${stats.ratingCoverage}%`}
        />
        <MetricCard
          icon={<Timer size={16} className="text-gold" />}
          label="Durata media club"
          value={stats.averageClubDuration > 0 ? `${stats.averageClubDuration} gg` : '—'}
        />
      </div>

      {/* Per-member completion rate */}
      <div className="bg-surface rounded-2xl border border-foreground/5 p-5">
        <h4 className="text-sm font-medium text-foreground/70 mb-4 flex items-center gap-2">
          <Crown size={14} className="text-gold" /> Tasso di completamento per membro
        </h4>
        <div className="space-y-3">
          {stats.memberStats
            .sort((a, b) => b.completed - a.completed)
            .map((m) => (
              <div key={m.user.id} className="space-y-1.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-xs text-white font-bold flex-shrink-0"
                      style={{ backgroundColor: m.user.avatarColor }}
                    >
                      {m.user.name[0]}
                    </div>
                    <span className="text-sm font-medium text-foreground truncate">{m.user.name}</span>
                  </div>
                  <div className="text-xs text-foreground/50 tabular-nums flex-shrink-0">
                    <span className="font-medium text-foreground/80">{m.completed}</span>
                    <span className="mx-1">/</span>
                    <span>{m.participated}</span>
                    <span className="ml-2 text-foreground/70 font-semibold">{m.rate}%</span>
                  </div>
                </div>
                <div className="h-2 w-full rounded-full bg-foreground/5 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${m.rate}%`,
                      backgroundColor: m.user.avatarColor,
                    }}
                  />
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {topPickerUser && stats.topPicker && (
          <HighlightCard
            icon={<Crown size={16} className="text-gold" />}
            title="Sceglie di più"
            primary={topPickerUser.name}
            secondary={`${stats.topPicker[1]} ${stats.topPicker[1] === 1 ? 'libro scelto' : 'libri scelti'}`}
            accentColor={topPickerUser.avatarColor}
          />
        )}
        {stats.topReader && stats.topReader.completed > 0 && (
          <HighlightCard
            icon={<BookOpen size={16} className="text-forest" />}
            title="Lettore più assiduo"
            primary={stats.topReader.user.name}
            secondary={`${stats.topReader.completed} ${stats.topReader.completed === 1 ? 'libro completato' : 'libri completati'}`}
            accentColor={stats.topReader.user.avatarColor}
          />
        )}
        {stats.mostCompletedBook.entry && stats.mostCompletedBook.count > 0 && (
          <HighlightCard
            icon={<CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400" />}
            title="Libro più amato"
            primary={stats.mostCompletedBook.entry.bookTitle}
            secondary={`${stats.mostCompletedBook.count}/${USERS.length} membri lo hanno completato`}
          />
        )}
        {stats.mostAbandonedBook.entry && stats.mostAbandonedBook.count > 0 && (
          <HighlightCard
            icon={<BookX size={16} className="text-red-500" />}
            title="Più abbandonato"
            primary={stats.mostAbandonedBook.entry.bookTitle}
            secondary={`${stats.mostAbandonedBook.count} ${stats.mostAbandonedBook.count === 1 ? 'abbandono' : 'abbandoni'}`}
          />
        )}
        {stats.consensusBook && (
          <HighlightCard
            icon={<Target size={16} className="text-emerald-500" />}
            title="Maggior consenso"
            primary={stats.consensusBook.entry.bookTitle}
            secondary={`Deviazione media: ${stats.consensusBook.spread!.toFixed(1)} stelle`}
          />
        )}
        {stats.divisiveBook && (
          <HighlightCard
            icon={<Scale size={16} className="text-gold" />}
            title="Più divisivo"
            primary={stats.divisiveBook.entry.bookTitle}
            secondary={`Deviazione media: ${stats.divisiveBook.spread!.toFixed(1)} stelle`}
          />
        )}
      </div>

      {/* Status distribution per member (compact) */}
      <div className="bg-surface rounded-2xl border border-foreground/5 p-5">
        <h4 className="text-sm font-medium text-foreground/70 mb-4">Distribuzione stati per membro</h4>
        <div className="overflow-x-auto -mx-2 px-2">
          <table className="w-full text-sm min-w-[420px]">
            <thead>
              <tr className="text-xs text-foreground/50 text-left">
                <th className="font-medium pb-2">Membro</th>
                <th className="font-medium pb-2 text-center">{STATUS_LABEL.completato}</th>
                <th className="font-medium pb-2 text-center">{STATUS_LABEL.in_lettura}</th>
                <th className="font-medium pb-2 text-center">{STATUS_LABEL.non_iniziato}</th>
                <th className="font-medium pb-2 text-center">{STATUS_LABEL.abbandonato}</th>
              </tr>
            </thead>
            <tbody>
              {stats.memberStats.map((m) => (
                <tr key={m.user.id} className="border-t border-foreground/5">
                  <td className="py-2.5">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] text-white font-bold"
                        style={{ backgroundColor: m.user.avatarColor }}
                      >
                        {m.user.name[0]}
                      </div>
                      <span className="font-medium text-foreground">{m.user.name}</span>
                    </div>
                  </td>
                  <td className="text-center tabular-nums text-emerald-600 dark:text-emerald-400 font-medium">{m.completed}</td>
                  <td className="text-center tabular-nums text-blue-600 dark:text-blue-400 font-medium">{m.reading}</td>
                  <td className="text-center tabular-nums text-foreground/50">{m.notStarted}</td>
                  <td className="text-center tabular-nums text-red-500 font-medium">{m.abandoned}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Rating stats */}
      {(stats.topRatedBook || stats.categoryAvgs.length > 0) && (
        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-foreground/70 flex items-center gap-2">
            <Star size={14} className="fill-gold text-gold" /> Statistiche voti
          </h4>

          {/* Top-line rating metrics */}
          {stats.overallAvgRating !== null && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="bg-surface rounded-2xl border border-foreground/5 p-4">
                <p className="text-xs text-foreground/60 font-medium mb-1.5">Media club</p>
                <div className="flex items-center gap-2">
                  <p className="font-display text-2xl font-bold text-foreground tabular-nums">
                    {stats.overallAvgRating.toFixed(1)}
                  </p>
                  <StarDisplay value={stats.overallAvgRating} />
                </div>
              </div>
              {stats.topRatedBook && (
                <div className="bg-surface rounded-2xl border border-foreground/5 p-4">
                  <p className="text-xs text-foreground/60 font-medium mb-1.5 flex items-center gap-1">
                    <Star size={10} className="fill-gold text-gold" /> Libro top
                  </p>
                  <p className="font-medium text-foreground text-sm leading-tight truncate">{stats.topRatedBook.entry.bookTitle}</p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <StarDisplay value={stats.topRatedBook.avg!} />
                    <span className="text-xs text-foreground/50 tabular-nums">{stats.topRatedBook.avg!.toFixed(1)}</span>
                  </div>
                </div>
              )}
              {stats.worstRatedBook && stats.worstRatedBook.entry?.id !== stats.topRatedBook?.entry.id && (
                <div className="bg-surface rounded-2xl border border-foreground/5 p-4">
                  <p className="text-xs text-foreground/60 font-medium mb-1.5">Libro meno amato</p>
                  <p className="font-medium text-foreground text-sm leading-tight truncate">{stats.worstRatedBook.entry.bookTitle}</p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <StarDisplay value={stats.worstRatedBook.avg!} />
                    <span className="text-xs text-foreground/50 tabular-nums">{stats.worstRatedBook.avg!.toFixed(1)}</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Per-member avg rating */}
          {stats.memberRatingStats.some((m) => m.avg !== null) && (
            <div className="bg-surface rounded-2xl border border-foreground/5 p-5">
              <h4 className="text-sm font-medium text-foreground/70 mb-4 flex items-center gap-2">
                <Star size={14} className="fill-gold text-gold" /> Voto medio per membro
              </h4>
              <div className="space-y-3">
                {stats.memberRatingStats
                  .filter((m) => m.avg !== null)
                  .sort((a, b) => b.avg! - a.avg!)
                  .map((m) => (
                    <div key={m.user.id} className="flex items-center justify-between gap-2 sm:gap-3">
                      <div className="flex items-center gap-2 min-w-0 flex-1">
                        <div
                          className="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-[10px] sm:text-xs text-white font-bold flex-shrink-0"
                          style={{ backgroundColor: m.user.avatarColor }}
                        >
                          {m.user.name[0]}
                        </div>
                        <span className="text-xs sm:text-sm font-medium text-foreground truncate">{m.user.name}</span>
                        <span className="text-[10px] sm:text-xs text-foreground/40 flex-shrink-0">({m.voted})</span>
                      </div>
                      <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
                        <StarDisplay value={m.avg!} />
                        <span className="text-xs sm:text-sm font-semibold text-foreground/80 tabular-nums w-7 text-right">{m.avg!.toFixed(1)}</span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Category averages */}
          {stats.categoryAvgs.length > 0 && (
            <div className="bg-surface rounded-2xl border border-foreground/5 p-5">
              <h4 className="text-sm font-medium text-foreground/70 mb-4">Media per categoria</h4>
              <div className="space-y-3">
                {stats.categoryAvgs.map((c) => (
                  <div key={c.key} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <span className="text-foreground/80 font-medium">{c.label}</span>
                      <div className="flex items-center gap-1.5">
                        <StarDisplay value={c.avg!} />
                        <span className="tabular-nums text-foreground/60 text-xs">{c.avg!.toFixed(1)}</span>
                      </div>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-foreground/5 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gold/70 transition-all"
                        style={{ width: `${(c.avg! / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Top voter highlight */}
          {stats.topVoter && (
            <HighlightCard
              icon={<Star size={16} className="fill-gold text-gold" />}
              title="Votatore più generoso"
              primary={stats.topVoter.user.name}
              secondary={`Media: ${stats.topVoter.avg!.toFixed(1)} su 5`}
              accentColor={stats.topVoter.user.avatarColor}
            />
          )}
        </div>
      )}
    </section>
  );
}

function MetricCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: number | string }) {
  return (
    <div className="bg-surface rounded-2xl border border-foreground/5 p-4 hover-lift">
      <div className="flex items-center gap-2 mb-1.5">
        {icon}
        <span className="text-xs text-foreground/60 font-medium">{label}</span>
      </div>
      <p className="font-display text-3xl font-bold text-foreground tabular-nums">{value}</p>
    </div>
  );
}

function HighlightCard({
  icon,
  title,
  primary,
  secondary,
  accentColor,
}: {
  icon: React.ReactNode;
  title: string;
  primary: string;
  secondary: string;
  accentColor?: string;
}) {
  return (
    <div className="bg-surface rounded-2xl border border-foreground/5 p-4 flex items-start gap-3">
      {accentColor ? (
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0"
          style={{ backgroundColor: accentColor }}
        >
          {primary[0]}
        </div>
      ) : (
        <div className="w-10 h-10 rounded-full bg-foreground/5 flex items-center justify-center flex-shrink-0">
          {icon}
        </div>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5 text-xs text-foreground/60 font-medium mb-0.5">
          {!accentColor ? null : icon}
          <span>{title}</span>
        </div>
        <p className="font-medium text-foreground truncate">{primary}</p>
        <p className="text-xs text-foreground/50 mt-0.5">{secondary}</p>
      </div>
    </div>
  );
}
