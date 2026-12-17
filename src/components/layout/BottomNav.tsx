import { NavLink } from 'react-router-dom';
<<<<<<< HEAD
import { BookOpen, Heart, History, BarChart3 } from 'lucide-react';
=======
import { BookOpen, Heart, History, BarChart3, Users, Settings } from 'lucide-react';
import { useUserStore } from '../../stores/userStore';
>>>>>>> master

const links = [
  { to: '/', icon: BookOpen, label: 'Libreria' },
  { to: '/wishlist', icon: Heart, label: 'Wishlist' },
<<<<<<< HEAD
=======
  { to: '/bookclub', icon: Users, label: 'Bookclub' },
>>>>>>> master
  { to: '/history', icon: History, label: 'Cronologia' },
  { to: '/stats', icon: BarChart3, label: 'Statistiche' },
];

export function BottomNav() {
<<<<<<< HEAD
  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface/95 backdrop-blur-md border-t border-foreground/5 safe-area-pb">
      <div className="flex items-center justify-around h-16">
        {links.map(({ to, icon: Icon, label }) => (
=======
  const currentUser = useUserStore((s) => s.currentUser);
  const allLinks = currentUser?.id === 'alessio'
    ? [...links, { to: '/catalogo', icon: Settings, label: 'Catalogo' }]
    : links;

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface/95 backdrop-blur-md border-t border-foreground/5 safe-area-pb">
      <div className="flex items-center justify-around h-[4.5rem]">
        {allLinks.map(({ to, icon: Icon, label }) => (
>>>>>>> master
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
<<<<<<< HEAD
              `flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors min-w-[60px] ${
=======
              `flex flex-col items-center justify-center gap-1 px-2 py-2 rounded-xl transition-all min-w-[58px] min-h-14 ${
>>>>>>> master
                isActive
                  ? 'text-forest'
                  : 'text-foreground/50 hover:text-foreground/70'
              }`
            }
          >
            <Icon size={22} />
<<<<<<< HEAD
            <span className="text-[10px] font-medium">{label}</span>
=======
            <span className="text-xs font-semibold">{label}</span>
>>>>>>> master
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
