import React from 'react';
import { CatalogPage } from './pages/catalog/CatalogPage';
import Footer from './shared/ui/Footer/Footer';
import Header from './widgets/header/Header';
import {Route, Routes, useLocation} from 'react-router-dom';
import ProfilePage from './pages/catalog/ui/Profile.tsx';

const App: React.FC = () => {
  const location = useLocation();
  const background = location.state?.background;
    return (
      <>
        <Routes location={background || location}>
          <Route path="/" element={
            <div>
              <div style={{ width: '1368px', margin: '0 auto' }}>
                <Header />
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  <CatalogPage />
                </div>
              </div>
              <Footer />
            </div>
          }>
          </Route>
          <Route
            path="/profile"
            element={
              // <ProtectedRoute>
                <ProfilePage />
              /*</ProtectedRoute>*/
            }
          >
            {/*<Route index element={<ProfileInfo />} />*/}
          </Route>
        </Routes>
      </>
    );
};

export default App;
