import React from "react";
import Header from "./widgets/header/Header";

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

export default App;
