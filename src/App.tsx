import React from 'react';
// import { FiltersPanel } from './features/filters/ui/FiltersPanel/filtersPanel';
import { CatalogPage } from './pages/catalog/CatalogPage';

const App: React.FC = () => {
    return (
        <div
            style={{
                display: 'flex',
                justifyContent: 'center',
            }}
        >
            <CatalogPage />
        </div>
    );
};

export default App;
