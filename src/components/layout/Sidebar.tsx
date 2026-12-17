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

export function Sidebar() {
<<<<<<< HEAD
  return (
    <aside className="hidden md:flex flex-col w-56 border-r border-foreground/5 bg-surface/50 h-[calc(100vh-3.5rem)] sticky top-14">
      <nav className="flex flex-col gap-1 p-3 mt-4">
        {links.map(({ to, icon: Icon, label }) => (
=======
  const currentUser = useUserStore((s) => s.currentUser);
  const allLinks = currentUser?.id === 'alessio'
    ? [...links, { to: '/catalogo', icon: Settings, label: 'Catalogo' }]
    : links;

  return (
    <aside className="hidden md:flex flex-col w-56 border-r border-foreground/5 bg-surface/50 h-[calc(100vh-3.5rem)] sticky top-14">
      <nav className="flex flex-col gap-1 p-3 mt-4">
        {allLinks.map(({ to, icon: Icon, label }) => (
>>>>>>> master
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-forest/10 text-forest'
                  : 'text-foreground/60 hover:text-foreground hover:bg-foreground/5'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
