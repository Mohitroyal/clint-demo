import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { MainLayout } from './layouts/MainLayout';
import { AdminSidebarLayout } from './layouts/AdminSidebarLayout';
import { ProtectedAdminRoute } from './components/Admin/ProtectedAdminRoute';
import { Home } from './pages/Home/Home';
import { Category } from './pages/Category/Category';
import { Article } from './pages/Article/Article';
import { Search } from './pages/Search/Search';
import { About } from './pages/About/About';
import { Contact } from './pages/Contact/Contact';
import { AdminLogin } from './pages/Admin/AdminLogin';
import { AdminOverview } from './pages/Admin/Overview';
import { NewsManager } from './pages/Admin/NewsManager';
import { CategoriesManager } from './pages/Admin/CategoriesManager';
import { AdsManager } from './pages/Admin/AdsManager';
import { SettingsManager } from './pages/Admin/SettingsManager';

export function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/category/:slug" element={<Category />} />
          <Route path="/news/:slug" element={<Article />} />
          <Route path="/search" element={<Search />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* Admin Login */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/demo-admin" element={<Navigate to="/admin" replace />} />

        {/* Protected Admin Routes */}
        <Route element={<ProtectedAdminRoute />}>
          <Route element={<AdminSidebarLayout />}>
            <Route path="/admin/dashboard" element={<AdminOverview />} />
            <Route path="/admin/news" element={<NewsManager />} />
            <Route path="/admin/categories" element={<CategoriesManager />} />
            <Route path="/admin/ads" element={<AdsManager />} />
            <Route path="/admin/settings" element={<SettingsManager />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
