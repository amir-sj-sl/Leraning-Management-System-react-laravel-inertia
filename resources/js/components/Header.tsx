import { dashboard, login, register } from '@/routes';
import { type SharedData } from '@/types';
import { Link, useForm, usePage } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { useState } from 'react';
import logo from './../../../public/images/logo.svg';
export default function Header() {
    const [mobileMenueIsOpen, setMobileMenueIsOpen] = useState(false);
    const { auth } = usePage<SharedData>().props;

    const { data, setData, post } = useForm({
        query: '',
    });

    const handleSearch = (e) => {
        e.preventDefault();
        // console.log(data);
        post('/course');
    };
    return (
        <header className="bg-primary">
            <div className="flex h-24 items-center gap-2 border-b-2 border-accent px-4 py-4 md:h-14 md:px-6">
                <Link href="/" className="w-16 max-sm:flex-1">
                    <img src={logo} alt="" />
                </Link>
                <nav className="hidden flex-1 justify-start gap-1.5 sm:flex">
                    <Link
                        href="/"
                        className="rounded-sm px-2 py-1 text-accent transition-colors hover:bg-primary-hover hover:text-accent-hover active:bg-primary-active active:text-accent-active"
                    >
                        Home
                    </Link>
                    <Link
                        href="/course"
                        className="rounded-sm px-2 py-1 text-accent transition-colors hover:bg-primary-hover hover:text-accent-hover active:bg-primary-active active:text-accent-active"
                    >
                        Courses
                    </Link>
                    <Link
                        href="/"
                        className="rounded-sm px-2 py-1 text-accent transition-colors hover:bg-primary-hover hover:text-accent-hover active:bg-primary-active active:text-accent-active"
                    >
                        About Us
                    </Link>
                    <Link
                        href="/"
                        className="rounded-sm px-2 py-1 text-accent transition-colors hover:bg-primary-hover hover:text-accent-hover active:bg-primary-active active:text-accent-active"
                    >
                        Contact
                    </Link>
                    <form
                        className="relative my-auto max-w-1/3 flex-1"
                        onSubmit={handleSearch}
                    >
                        <label htmlFor="" className="hidden">
                            Search
                        </label>
                        <input
                            type="search"
                            placeholder="Search..."
                            onChange={(e) => setData('query', e.target.value)}
                            className="w-full rounded-2xl border-2 border-accent px-2 py-0.5 text-accent"
                        />
                        <button
                            type="submit"
                            className="absolute top-0.5 right-1 rounded-full text-accent"
                        >
                            <Search />
                        </button>
                    </form>
                </nav>
                <div className="flex gap-2 *:px-3 *:py-2 *:text-xl *:sm:text-base">
                    {auth.user ? (
                        <>
                            <Link
                                href={dashboard()}
                                className="rounded-sm bg-accent text-secondary transition-colors hover:bg-accent-hover hover:text-secondary-hover active:bg-accent-active active:text-secondary-active"
                            >
                                Dashboard
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link
                                href={register()}
                                className="rounded-sm bg-primary text-accent transition-colors hover:bg-primary-hover hover:text-accent-hover active:bg-primary-active active:text-accent-active"
                            >
                                Sign Up
                            </Link>
                            <Link
                                href={login()}
                                className="rounded-sm bg-accent text-secondary transition-colors hover:bg-accent-hover hover:text-secondary-hover active:bg-accent-active active:text-secondary-active"
                            >
                                Login
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <div
                    className="py-5"
                    onClick={() => setMobileMenueIsOpen(!mobileMenueIsOpen)}
                >
                    <div
                        className={
                            !mobileMenueIsOpen
                                ? "h-1.5 w-10 rounded-full bg-accent before:block before:h-1.5 before:w-10 before:translate-y-4 before:rounded-full before:bg-accent before:[content:''] after:block after:h-1.5 after:w-10 after:-translate-y-5.5 after:rounded-full after:bg-accent after:[content:''] sm:hidden"
                                : "ml-4 h-1.5 w-10 before:block before:h-1.5 before:w-10 before:rotate-45 before:rounded-full before:bg-accent before:[content:''] after:block after:h-1.5 after:w-10 after:-translate-y-1.5 after:-rotate-45 after:rounded-full after:bg-accent after:[content:''] sm:hidden"
                        }
                    ></div>
                </div>
            </div>
            {/* Moile Menu */}
            <nav
                className={`${mobileMenueIsOpen ? 'flex' : 'hidden'} flex-col justify-start sm:hidden`}
            >
                <Link
                    href="/"
                    className="rounded-sm px-4 py-5 text-3xl text-accent transition-colors hover:bg-primary-hover hover:text-accent-hover active:bg-primary-active active:text-accent-active"
                >
                    Home
                </Link>
                <Link
                    href="/course"
                    className="rounded-sm px-4 py-5 text-3xl text-accent transition-colors hover:bg-primary-hover hover:text-accent-hover active:bg-primary-active active:text-accent-active"
                >
                    Courses
                </Link>
                <Link
                    href="/"
                    className="rounded-sm px-4 py-5 text-3xl text-accent transition-colors hover:bg-primary-hover hover:text-accent-hover active:bg-primary-active active:text-accent-active"
                >
                    About Us
                </Link>
                <Link
                    href="/"
                    className="rounded-sm px-4 py-5 text-3xl text-accent transition-colors hover:bg-primary-hover hover:text-accent-hover active:bg-primary-active active:text-accent-active"
                >
                    Contact
                </Link>
                <form
                    className="relative my-auto w-full px-4 pb-5 text-3xl"
                    onSubmit={handleSearch}
                >
                    <label htmlFor="" className="hidden">
                        Search
                    </label>
                    <input
                        type="search"
                        placeholder="Search..."
                        onChange={(e) => setData('query', e.target.value)}
                        className="w-full rounded-full border-2 border-accent px-4 py-5 text-accent"
                    />
                    <button
                        type="submit"
                        className="absolute top-1 right-7 rounded-full text-accent"
                    >
                        <Search size={64} />
                    </button>
                </form>
            </nav>
        </header>
    );
}
