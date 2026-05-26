import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import type { ReadingEntry } from '../../types';
import { useUiStore } from '../../stores/uiStore';

interface MonthlyChartProps {
  entries: ReadingEntry[];
  type: 'books' | 'pages';
}

function getLast12Months(): { key: string; label: string }[] {
  const months = [];
  const now = new Date();
  for (let i = 11; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push({
      key: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`,
      label: d.toLocaleDateString('it-IT', { month: 'short' }),
    });
  }
  return months;
}

export function MonthlyChart({ entries, type }: MonthlyChartProps) {
  const { theme } = useUiStore();
  const isDark = theme === 'dark';

  const barFill     = isDark ? '#7FC4A8' : '#2D4A3E';
  const lineStroke  = isDark ? '#D4A876' : '#C4956A';
  const tickColor   = isDark ? '#A09B96' : '#888888';
  const tooltipStyle = {
    borderRadius: 12,
    border: 'none',
    boxShadow: isDark ? '0 4px 16px rgba(0,0,0,0.5)' : '0 4px 12px rgba(0,0,0,0.1)',
    backgroundColor: isDark ? '#292524' : '#ffffff',
    color: isDark ? '#F0EBE3' : '#1A1A1A',
  };

  const months = getLast12Months();

  const data = months.map(({ key, label }) => {
    if (type === 'books') {
      const count = entries.filter((e) => {
        if (e.status !== 'completato' || !e.endDate) return false;
        const d = e.endDate.toDate();
        const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
        return k === key;
      }).length;
      return { name: label, valore: count };
    } else {
      const pages = entries
        .filter((e) => {
          if (!e.endDate) return false;
          const d = e.endDate.toDate();
          const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
          return k === key;
        })
        .reduce((sum, e) => sum + (e.pagesRead ?? e.totalPages ?? 0), 0);
      return { name: label, valore: pages };
    }
  });

  const title = type === 'books' ? 'Libri completati per mese' : 'Pagine lette per mese';

  return (
    <div className="bg-surface rounded-2xl border border-foreground/5 p-4">
      <h3 className="text-sm font-medium text-foreground/70 mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={200}>
        {type === 'books' ? (
          <BarChart data={data}>
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} allowDecimals={false} />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="valore" fill={barFill} radius={[6, 6, 0, 0]} />
          </BarChart>
        ) : (
          <LineChart data={data}>
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: tickColor }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={tooltipStyle} />
            <Line type="monotone" dataKey="valore" stroke={lineStroke} strokeWidth={2} dot={{ fill: lineStroke, r: 3 }} />
          </LineChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
