import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import type { ReadingEntry } from '../../types';
import { STATUS_LABELS, LANGUAGE_FLAGS } from '../../utils/constants';
import { useUiStore } from '../../stores/uiStore';

interface DistributionChartProps {
  entries: ReadingEntry[];
  type: 'status' | 'language';
  books?: { language: string }[];
}

const STATUS_CHART_COLORS = ['#F59E0B', '#3B82F6', '#10B981', '#EF4444'];
const LANG_CHART_COLORS_LIGHT = ['#2D4A3E', '#C4956A', '#3B82F6', '#8B5CF6', '#EC4899', '#F97316', '#6B7280'];
const LANG_CHART_COLORS_DARK  = ['#7FC4A8', '#D4A876', '#60A5FA', '#A78BFA', '#F472B6', '#FB923C', '#9CA3AF'];

export function DistributionChart({ entries, type, books }: DistributionChartProps) {
  const { theme } = useUiStore();
  const isDark = theme === 'dark';

  const tooltipStyle = {
    borderRadius: 12,
    border: 'none',
    boxShadow: isDark ? '0 4px 16px rgba(0,0,0,0.5)' : '0 4px 12px rgba(0,0,0,0.1)',
    backgroundColor: isDark ? '#292524' : '#ffffff',
    color: isDark ? '#F0EBE3' : '#1A1A1A',
  };
  let data: { name: string; value: number }[] = [];
  let colors: string[] = [];

  if (type === 'status') {
    const statuses = ['da_leggere', 'in_lettura', 'completato', 'abbandonato'] as const;
    data = statuses
      .map((s) => ({
        name: STATUS_LABELS[s],
        value: entries.filter((e) => e.status === s).length,
      }))
      .filter((d) => d.value > 0);
    colors = STATUS_CHART_COLORS;
  } else if (type === 'language' && books) {
    const langCounts: Record<string, number> = {};
    books.forEach((b) => {
      const lang = b.language || 'other';
      langCounts[lang] = (langCounts[lang] || 0) + 1;
    });
    data = Object.entries(langCounts)
      .map(([key, value]) => ({
        name: `${LANGUAGE_FLAGS[key] ?? '🌐'} ${key.toUpperCase()}`,
        value,
      }))
      .sort((a, b) => b.value - a.value);
    colors = isDark ? LANG_CHART_COLORS_DARK : LANG_CHART_COLORS_LIGHT;
  }

  const title = type === 'status' ? 'Distribuzione per stato' : 'Distribuzione per lingua';

  if (data.length === 0) {
    return (
      <div className="bg-surface rounded-2xl border border-foreground/5 p-4">
        <h3 className="text-sm font-medium text-foreground/70 mb-4">{title}</h3>
        <p className="text-center text-foreground/40 py-8 text-sm">Nessun dato disponibile</p>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-2xl border border-foreground/5 p-4">
      <h3 className="text-sm font-medium text-foreground/70 mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            dataKey="value"
            paddingAngle={2}
          >
            {data.map((_, index) => (
              <Cell key={index} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip contentStyle={tooltipStyle} />
          <Legend
            verticalAlign="bottom"
            height={36}
            formatter={(value) => <span className="text-xs text-foreground/70">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
