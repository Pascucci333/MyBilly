import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { useUserStore } from './stores/userStore';
import { useUiStore } from './stores/uiStore';
import { ToastContainer } from './components/ui/Toast';

const UserSelectPage = lazy(() => import('./pages/UserSelectPage'));
const LibraryPage = lazy(() => import('./pages/LibraryPage'));
const BookAddPage = lazy(() => import('./pages/BookAddPage'));
const BookEditPage = lazy(() => import('./pages/BookEditPage'));
const WishlistPage = lazy(() => import('./pages/WishlistPage'));
const HistoryPage = lazy(() => import('./pages/HistoryPage'));
const StatsPage = lazy(() => import('./pages/StatsPage'));
<<<<<<< HEAD
=======
const BookclubPage = lazy(() => import('./pages/BookclubPage'));
const CatalogSettingsPage = lazy(() => import('./pages/CatalogSettingsPage'));
>>>>>>> master

function PageLoader() {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="w-8 h-8 border-2 border-forest/30 border-t-forest rounded-full animate-spin" />
    </div>
  );
}

function RequireUser({ children }: { children: React.ReactNode }) {
  const currentUser = useUserStore((s) => s.currentUser);
  if (!currentUser) return <Navigate to="/select-user" replace />;
  return <>{children}</>;
}

function App() {
  const { theme } = useUiStore();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/select-user" element={<UserSelectPage />} />
          <Route
            element={
              <RequireUser>
                <AppLayout />
              </RequireUser>
            }
          >
            <Route path="/" element={<LibraryPage />} />
            <Route path="/book/add" element={<BookAddPage />} />
            <Route path="/book/:id/edit" element={<BookEditPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/stats" element={<StatsPage />} />
<<<<<<< HEAD
=======
            <Route path="/bookclub" element={<BookclubPage />} />
            <Route path="/catalogo" element={<CatalogSettingsPage />} />
>>>>>>> master
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <ToastContainer />
    </BrowserRouter>
  );
}

export default App;
