import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';

export function AppLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 bg-forest text-white px-3 py-2 rounded-lg">
        Vai al contenuto
      </a>
      <Header />
      <div className="flex">
        <Sidebar />
        <main id="main-content" className="flex-1 min-h-[calc(100vh-3.5rem)] pb-20 md:pb-6">
          <div className="max-w-6xl mx-auto px-4 md:px-6 py-6">
            <Outlet />
          </div>
        </main>
      </div>
      <BottomNav />
    </div>
  );
}
