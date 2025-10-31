import Layout from '@/components/Layout';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

export default function show() {
    const { lesson, course } = usePage<SharedData>().props;
    console.log(lesson.content);
    console.log(course);
    return (
        <main className="mx-auto max-w-[1440px] px-8 py-8 text-secondary sm:px-24 sm:py-16">
            <Head title={`${lesson.name}`} />
            <div className="border-b border-secondary">
                <Link href={`/course/${course.id}`}>
                    <p className="font-semibold hover:text-secondary-hover active:text-secondary-active">
                        {course.name}
                    </p>
                </Link>
                <h1 className="text-3xl font-bold">
                    Lesson{lesson.order}: {lesson.name}
                </h1>
            </div>
            <div className="flex flex-col justify-between gap-6 pt-8 lg:flex-row">
                <div className="">
                    <video
                        controls
                        playsInline
                        width="100%"
                        className="aspect-video"
                    >
                        {/* <source src={lesson.content} /> */}
                        <source src="https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" />
                        <p className="py-16 text-center text-3xl text-secondary">
                            Sorry your browser doesn't support this format.
                        </p>
                    </video>
                </div>
                <div className="flex flex-col">
                    <p className="justify-between bg-secondary p-4 text-primary sm:justify-start">
                        {lesson.description}
                    </p>
                    <div className="mt-4 flex gap-1 sm:gap-6">
                        <Link className="text-seconday rounded-xl bg-accent px-3 py-1.5 hover:bg-accent-hover hover:text-secondary-hover active:bg-accent-active active:text-secondary-active">
                            Next Lesson
                        </Link>
                        <Link className="text-seconday rounded-xl bg-accent px-3 py-1.5 hover:bg-accent-hover hover:text-secondary-hover active:bg-accent-active active:text-secondary-active">
                            Previous Lesson
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}

show.layout = (page) => <Layout children={page} />;
