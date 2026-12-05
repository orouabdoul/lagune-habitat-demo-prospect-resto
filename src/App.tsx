import { lazy } from 'react';
import { BrowserRouter, HashRouter, Route, Routes } from 'react-router';
import { Layout } from './components/layout/Layout';
import { FavoritesProvider } from './hooks/useFavorites';
import { LangProvider } from './i18n';
import Home from './pages/Home';

const Catalogue = lazy(() => import('./pages/Catalogue'));
const PropertyPage = lazy(() => import('./pages/PropertyPage'));
const Neighborhoods = lazy(() => import('./pages/Neighborhoods'));
const Owners = lazy(() => import('./pages/Owners'));
const NotFound = lazy(() => import('./pages/NotFound'));
const ProspectLink = lazy(() => import('./pages/ProspectLink'));

// Netlify : URLs propres (/biens/LH-L-201). Aperçu autonome : VITE_ROUTER=hash.
const Router = import.meta.env.VITE_ROUTER === 'hash' ? HashRouter : BrowserRouter;

export default function App() {
  return (
    <LangProvider>
      <FavoritesProvider>
            <Router>
              <Routes>
                <Route element={<Layout />}>
                  <Route index element={<Home />} />
                  <Route path="biens" element={<Catalogue />} />
                  <Route path="biens/:ref" element={<PropertyPage />} />
                  <Route path="quartiers" element={<Neighborhoods />} />
                  <Route path="proprietaires" element={<Owners />} />
                  <Route path="lien-prospect" element={<ProspectLink />} />
                  <Route path="*" element={<NotFound />} />
                </Route>
              </Routes>
            </Router>
      </FavoritesProvider>
    </LangProvider>
  );
}
