import { Link } from '@inertiajs/react';

export default function OurCourseCard({ course }) {
    // console.log(course);
    return (
        <div className="flex flex-col rounded-lg bg-secondary p-6 text-text-color sm:p-8 xl:min-h-130 xl:min-w-130">
            <img
                src={course.image_url}
                alt={course.name}
                className="rounded-md"
            />
            <div className="mt-4 mb-6 flex flex-col justify-between gap-4 sm:flex-row">
                <div>
                    <Link
                        href="/"
                        className="rounded-md border-1 border-accent px-2 py-1 text-sm text-accent hover:border-accent-hover hover:text-accent-hover"
                    >
                        {course.category.name}
                    </Link>
                </div>
                <Link
                    href="/"
                    className="text-sm font-semibold text-accent hover:text-accent-hover"
                >
                    By {course.owner.name}
                </Link>
            </div>
            <h4 className="mb-2 text-lg font-black text-text-color">
                {course.name}
            </h4>
            <p className="text-accent">{course.description}</p>
            <Link
                href={`/course/${course.id}`}
                className="mt-auto flex h-8 w-full items-center justify-center rounded-sm bg-primary hover:bg-primary-hover active:bg-primary-active"
            >
                <span className="text-secondary hover:text-secondary-hover active:text-secondary-active">
                    Get it Now
                </span>
            </Link>
        </div>
    );
}
