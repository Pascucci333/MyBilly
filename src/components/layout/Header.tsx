import { useUserStore } from '../../stores/userStore';
import { useUiStore } from '../../stores/uiStore';
import { Moon, Sun, UserCircle, Smartphone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Header() {
  const { currentUser, clearUser } = useUserStore();
  const { theme, toggleTheme } = useUiStore();
  const navigate = useNavigate();

  const handleChangeUser = () => {
    clearUser();
    navigate('/select-user');
  };

  return (
    <header className="safe-area-pt sticky top-0 z-40 flex items-center justify-between px-4 md:px-6 min-h-14 bg-background/80 backdrop-blur-md border-b border-foreground/5">
      <h1 className="font-display text-xl font-bold text-forest tracking-tight">MyBilly</h1>

      <div className="flex items-center gap-2">
        <a
          href="/downloads/ios/"
          className="inline-flex min-h-10 items-center gap-1.5 px-2.5 sm:px-3 rounded-xl bg-gold/10 text-gold-dark hover:bg-gold/20 transition-colors"
          aria-label="Scarica l'app MyBilly per iOS"
          title="Scarica l'app per iOS"
        >
          <Smartphone size={17} />
          <span className="hidden sm:inline text-sm font-semibold">App iOS</span>
        </a>

        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl hover:bg-foreground/5 transition-colors"
          aria-label={theme === 'light' ? 'Attiva tema scuro' : 'Attiva tema chiaro'}
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        {currentUser && (
          <button
            onClick={handleChangeUser}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-foreground/5 transition-colors text-sm"
            aria-label="Cambia utente"
          >
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
              style={{ backgroundColor: currentUser.avatarColor }}
            >
              {currentUser.name[0]}
            </div>
            <span className="hidden sm:inline text-foreground/70">{currentUser.name}</span>
            <UserCircle size={14} className="text-foreground/40" />
          </button>
        )}
      </div>
    </header>
  );
}
