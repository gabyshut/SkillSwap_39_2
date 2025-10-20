import React from "react";
import Header from "./widgets/header/Header";
import {ErrorsPage} from './pages/catalog/ui/Error/errorsPage'

const App: React.FC = () => {
  return (
        <div
            style={{
                display: 'flex',
                justifyContent: 'center',
            }}
        >
            <CatalogPage />
            <ErrorsPage errorType="404" />
            <ErrorsPage errorType="500" />
        </div>
    );

export default App;
