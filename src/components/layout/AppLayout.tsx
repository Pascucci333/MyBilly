import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';

export function AppLayout() {
  return (
<<<<<<< HEAD
    <div className="min-h-screen bg-background text-foreground">
=======
    <div className="app-canvas min-h-screen bg-background text-foreground overflow-x-hidden">
>>>>>>> master
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 bg-forest text-white px-3 py-2 rounded-lg">
        Vai al contenuto
      </a>
      <Header />
      <div className="flex">
        <Sidebar />
<<<<<<< HEAD
        <main id="main-content" className="flex-1 min-h-[calc(100vh-3.5rem)] pb-20 md:pb-6">
          <div className="max-w-6xl mx-auto px-4 md:px-6 py-6">
=======
        <main id="main-content" className="flex-1 min-w-0 min-h-[calc(100vh-3.5rem)] pb-24 md:pb-8">
          <div className="max-w-6xl mx-auto px-4 sm:px-5 md:px-7 py-6 md:py-8">
>>>>>>> master
            <Outlet />
          </div>
        </main>
      </div>
      <BottomNav />
    </div>
  );
}
