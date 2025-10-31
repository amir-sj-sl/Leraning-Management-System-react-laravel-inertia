import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type SharedData } from '@/types';
import { /* Head,*/ Link, useForm, usePage } from '@inertiajs/react';

export const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function show() {
    const { lesson, course } = usePage<SharedData>().props;
    console.log(lesson);
    console.log(course);

    const { delete: destroy, processing } = useForm();

    function handleDelete(e) {
        e.preventDefault();
        if (confirm('Are you sure?')) {
            destroy(`/admin/lesson/${lesson.id}`);
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <main className="h-full bg-primary px-12">
                <div className="my-4 border-b border-secondary py-4">
                    <h1 className="py-2 text-4xl text-secondary">
                        Lesson Info
                    </h1>
                    <p className="text-secondary">blah blah</p>
                </div>

                <div className="mb-4 flex flex-col bg-secondary px-6 py-4">
                    <div className="mb-4 flex">
                        <div className="flex-2">
                            <div className="mb-2 text-2xl">
                                <span className="text-accent">Name: </span>{' '}
                                <span className="text-text-color">
                                    {lesson.name}
                                </span>
                            </div>
                            <div>
                                <span className="text-accent">ID</span>:{' '}
                                <span className="text-text-color">
                                    {lesson.id}
                                </span>
                            </div>
                            <div>
                                <Link>
                                    <span className="text-accent">Course</span>:{' '}
                                    <span className="text-text-color">
                                        <Link
                                            href={`/admin/course/${course.id}`}
                                        >
                                            {course.name}
                                        </Link>
                                    </span>
                                </Link>
                            </div>
                            <div>
                                <span className="text-accent">
                                    Order in Course
                                </span>
                                :{' '}
                                <span className="text-text-color">
                                    {lesson.order}
                                </span>
                            </div>
                            <div>
                                <span className="text-accent">
                                    Description: <br />
                                </span>
                                <span className="text-text-color">
                                    {lesson.description}
                                </span>
                            </div>
                            <div>
                                <span className="text-accent">
                                    Content: <br />
                                </span>
                                <span className="text-text-color">
                                    {lesson.content}
                                </span>
                            </div>
                            <div>
                                <span className="text-accent">
                                    Create Time:{' '}
                                </span>
                                :{' '}
                                <span className="text-text-color">
                                    {lesson.created_at
                                        .slice(0, 19)
                                        .replace('T', ' at ')}
                                </span>
                            </div>
                            <div>
                                <span className="text-accent">
                                    Last Update Time:
                                </span>{' '}
                                <span className="text-text-color">
                                    {lesson.updated_at
                                        .slice(0, 19)
                                        .replace('T', ' at ')}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <form onSubmit={handleDelete}>
                            <button
                                type="submit"
                                className="rounded-2xl bg-accent px-6 py-1 text-text-color hover:cursor-pointer hover:bg-accent-hover hover:text-text-color-hover active:bg-accent-active active:text-text-color-active"
                            >
                                Delete lesson
                            </button>
                        </form>

                        <a
                            href={`/admin/lesson/${lesson.id}/edit`}
                            className="rounded-2xl bg-accent px-6 py-1 text-text-color hover:cursor-pointer hover:bg-accent-hover hover:text-text-color-hover active:bg-accent-active active:text-text-color-active"
                        >
                            Edit lesson
                        </a>
                    </div>
                </div>
            </main>
        </AppLayout>
    );
}
