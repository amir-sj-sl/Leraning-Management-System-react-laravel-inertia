import { usePage } from '@inertiajs/react';
import Footer from './Footer';
import Header from './Header';

export default function Layout({ children }) {
    const { auth } = usePage<SharedData>().props;

    return (
        <div className="relative flex flex-col bg-primary">
            <div className="sticky top-0">
                <Header auth={auth} />
            </div>
            <div>{children}</div>
            <Footer />
        </div>
    );
}
