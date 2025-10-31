import { Link } from '@inertiajs/react';

export default function Footer() {
    // const currentYear = new Date('Year')
    const currentYear = new Date().getFullYear();
    return (
        <div className="bg-secondary px-12 pt-20">
            <div className="flex flex-col gap-4 pb-8 sm:flex-row">
                <div className="mt-auto flex flex-1 flex-col text-text-color">
                    <a
                        href="mailto:mail@info.com"
                        className="hover:text-text-color-hover active:text-text-color-active"
                    >
                        mail@info.com
                    </a>
                    <a
                        href="tel:91123456789"
                        className="hover:text-text-color-hover active:text-text-color-active"
                    >
                        +91 123 456 789
                    </a>
                    <span>Somewher in the World</span>
                </div>

                <div className="flex flex-1 flex-wrap justify-between">
                    <div className="flex flex-col">
                        <span className="font-bold text-text-color">Home</span>
                        <Link
                            className="text-accent hover:text-accent-hover active:text-accent-active"
                            href="/"
                        >
                            Benefits
                        </Link>
                        <Link
                            className="text-accent hover:text-accent-hover active:text-accent-active"
                            href="/course"
                        >
                            Our Courses
                        </Link>
                        <Link
                            className="text-accent hover:text-accent-hover active:text-accent-active"
                            href="/"
                        >
                            Our Testimonials
                        </Link>
                        <Link
                            className="text-accent hover:text-accent-hover active:text-accent-active"
                            href="/"
                        >
                            Our FAQ
                        </Link>
                    </div>

                    <div className="flex flex-col">
                        <span className="font-bold text-text-color">
                            About Us
                        </span>
                        <Link
                            className="text-accent hover:text-accent-hover active:text-accent-active"
                            href="/"
                        >
                            Company
                        </Link>
                        <Link
                            className="text-accent hover:text-accent-hover active:text-accent-active"
                            href="/"
                        >
                            Achivments
                        </Link>
                        <Link
                            className="text-accent hover:text-accent-hover active:text-accent-active"
                            href="/"
                        >
                            Our Goals
                        </Link>
                    </div>

                    <div className="">
                        <span className="font-bold text-text-color">
                            Social Profiles
                        </span>
                    </div>
                </div>
            </div>

            <div className="border-t-1 border-accent">
                <span className="block border-t-2 pt-8 pb-4 text-center text-sm text-text-color">
                    &copy;{currentYear} All Rights Reserved
                </span>
            </div>
        </div>
    );
}
