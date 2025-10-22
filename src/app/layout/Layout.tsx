import { Outlet } from 'react-router-dom';
import Footer from '../../shared/ui/Footer/Footer';

import Header from '../../widgets/header/Header';

export function Layout() {
    return (
        <div>
            <div
                style={{
                    width: '1368px',
                    margin: '0 auto',
                }}
            >
                <Header />
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'center',
                        flex: 1,
                    }}
                >
                    <Outlet />
                </div>
            </div>
            <Footer />
        </div>
    );
}
