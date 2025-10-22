// App.tsx
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CatalogPage } from './pages/catalog/CatalogPage';
import Header from './widgets/header/Header';
import Footer from './shared/ui/Footer/Footer';
import LoginPage from './pages/login/ui/LoginPage';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth/login" element={<LoginPage />} />
        <Route
          path="*"
          element={
            <>
              <Header />
              <Routes>
                <Route path="/catalog" element={<CatalogPage />} />
              </Routes>
              <Footer />
            </>
          }
        />
      </Routes>
    </BrowserRouter>

  );
};

export default App;
