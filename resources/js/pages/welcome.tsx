// import { dashboard, login, register } from '@/routes';
import Benefits from '@/components/landingpage/Benefits';
import OurCourse from '@/components/landingpage/OurCourse';
import Testiomonials from '@/components/landingpage/Testiomonials';
import Layout from '@/components/Layout';
import { type SharedData } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import Hero from '../components/landingpage/Hero';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;
    const { ourCourse } = usePage<SharedData>().props;

    return (
        <div className="">
            <Head title="Welcome" />
            <Hero />
            <div className="mx-auto max-w-[1440px] px-8 *:py-8 sm:px-24 sm:*:py-16">
                <Benefits />
                <OurCourse ourCourse={ourCourse} />
                <Testiomonials />
            </div>
        </div>
    );
}

Welcome.layout = (page) => <Layout children={page} />;
// Welcome.layout = (page) => <Layout title="bib">{page}</Layout>;
