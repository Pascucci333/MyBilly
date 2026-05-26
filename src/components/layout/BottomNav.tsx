import { NavLink } from 'react-router-dom';
import { BookOpen, Heart, History, BarChart3 } from 'lucide-react';

const links = [
  { to: '/', icon: BookOpen, label: 'Libreria' },
  { to: '/wishlist', icon: Heart, label: 'Wishlist' },
  { to: '/history', icon: History, label: 'Cronologia' },
  { to: '/stats', icon: BarChart3, label: 'Statistiche' },
];

export function BottomNav() {
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface/95 backdrop-blur-md border-t border-foreground/5 safe-area-pb">
      <div className="flex items-center justify-around h-16">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors min-w-[60px] ${
                isActive
                  ? 'text-forest'
                  : 'text-foreground/50 hover:text-foreground/70'
              }`
            }
          >
            <Icon size={22} />
            <span className="text-[10px] font-medium">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
