import React from 'react';
import { CatalogPage } from './pages/catalog/CatalogPage';
import Footer from './shared/ui/Footer/Footer';
import Header from './widgets/header/Header';

const App: React.FC = () => {
    return (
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
    );
};

export default App;
