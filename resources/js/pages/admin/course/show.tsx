import AppLayout from '@/layouts/app-layout';
import { type SharedData } from '@/types';
import { /* Head,*/ Link, useForm, usePage } from '@inertiajs/react';

export default function show() {
    const { course } = usePage<SharedData>().props;
    const { lessons } = usePage<SharedData>().props;
    console.log(course);
    console.log(lessons);

    const { delete: destroy, processing } = useForm();

    function handleDelete(e) {
        e.preventDefault();
        if (confirm('Are you sure?')) {
            destroy(`/admin/course/${course.id}`);
        }
    }

    function handleDeleteLesson(e, id) {
        e.preventDefault();
        if (confirm('Are you sure?')) {
            destroy(`/admin/lesson/${id}`);
        }
    }

    return (
        <AppLayout>
            <main className="h-full bg-primary px-12">
                <div className="my-4 border-b border-secondary py-4">
                    <h1 className="py-2 text-4xl text-secondary">
                        Course Info
                    </h1>
                    <p className="text-secondary">blah blah</p>
                </div>

                <div className="mb-4 flex flex-col bg-secondary px-6 py-4">
                    <div className="mb-4 flex">
                        <div className="flex-2">
                            <div className="mb-2 text-2xl">
                                <span className="text-accent">Name: </span>{' '}
                                <span className="text-text-color">
                                    {course.name}
                                </span>
                            </div>
                            <div>
                                <span className="text-accent">ID</span>:{' '}
                                <span className="text-text-color">
                                    {course.id}
                                </span>
                            </div>
                            <div>
                                <Link>
                                    <span className="text-accent">Teacher</span>
                                    :{' '}
                                    <span className="text-text-color">
                                        {course.owner.name}
                                    </span>
                                </Link>
                            </div>
                            <div>
                                <Link>
                                    <span className="text-accent">
                                        Category
                                    </span>
                                    :{' '}
                                    <span className="text-text-color">
                                        {course.category.name}
                                    </span>
                                </Link>
                            </div>
                            <div>
                                <span className="text-accent">Price</span>:{' '}
                                <span className="text-text-color">
                                    ${course.price}
                                </span>
                            </div>
                            <div>
                                <span className="text-accent">Image URL</span>:{' '}
                                <span className="text-text-color">
                                    {course.image_url}
                                </span>
                            </div>
                            <div>
                                <span className="text-accent">Status</span>:{' '}
                                <span className="text-text-color">
                                    {course.status}
                                </span>
                            </div>
                            <div>
                                <span className="text-accent">
                                    Enrollments:
                                </span>
                                :{' '}
                                <span className="text-text-color">
                                    {course.enrollments_count}
                                </span>
                            </div>
                            <div>
                                <span className="text-accent">
                                    Description: <br />
                                </span>
                                <span className="text-text-color">
                                    {course.description}
                                </span>
                            </div>
                            <div>
                                <span className="text-accent">
                                    Create Time:{' '}
                                </span>
                                :{' '}
                                <span className="text-text-color">
                                    {course.created_at
                                        .slice(0, 19)
                                        .replace('T', ' at ')}
                                </span>
                            </div>
                            <div>
                                <span className="text-accent">
                                    Last Update Time:
                                </span>{' '}
                                <span className="text-text-color">
                                    {course.updated_at
                                        .slice(0, 19)
                                        .replace('T', ' at ')}
                                </span>
                            </div>
                        </div>

                        <div className="flex-1">
                            <img src={course.image_url} alt="" />
                        </div>
                    </div>

                    <div className="flex gap-2">
                        <form onSubmit={handleDelete}>
                            <button
                                type="submit"
                                className="rounded-2xl bg-accent px-6 py-1 text-text-color hover:cursor-pointer hover:bg-accent-hover hover:text-text-color-hover active:bg-accent-active active:text-text-color-active"
                            >
                                Delete Course
                            </button>
                        </form>

                        <a
                            href={`/admin/course/${course.id}/edit`}
                            className="rounded-2xl bg-accent px-6 py-1 text-text-color hover:cursor-pointer hover:bg-accent-hover hover:text-text-color-hover active:bg-accent-active active:text-text-color-active"
                        >
                            Edit Course
                        </a>
                    </div>
                </div>

                {/* Lessons Table */}
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-primary-hover rounded-lg bg-primary text-sm shadow">
                        <thead className="bg-primary-active">
                            <tr>
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent"
                                >
                                    ID
                                </th>
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent"
                                >
                                    Order
                                </th>
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent"
                                >
                                    Name
                                </th>
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent"
                                >
                                    Create Time
                                </th>
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent"
                                >
                                    Edit
                                </th>
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent"
                                >
                                    Delete
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-primary-hover text-secondary">
                            {lessons.map((lesson, _) => (
                                <tr
                                    key={lesson.order}
                                    className="h-2 hover:bg-primary-hover"
                                >
                                    <td className="px-2 py-1.5">
                                        <Link
                                            href={`/admin/lesson/${lesson.id}`}
                                        >
                                            {lesson.id}
                                        </Link>
                                    </td>
                                    <td className="px-2 py-1.5">
                                        {lesson.order}
                                    </td>
                                    <Link href={`/admin/lesson/${lesson.id}`}>
                                        {lesson.name}
                                    </Link>
                                    <td className="px-2 py-1.5">
                                        {lesson.created_at
                                            .slice(0, 19)
                                            .replace('T', ' at ')}
                                    </td>
                                    <td className="px-2 py-1.5 text-center">
                                        <a
                                            href={`/admin/lesson/${lesson.id}/edit`}
                                            type="submit"
                                            className="rounded bg-blue-600 px-3 py-1 text-white transition hover:cursor-pointer hover:bg-blue-700"
                                        >
                                            Edit
                                        </a>
                                    </td>
                                    <td className="px-2 py-1.5 text-center">
                                        <form
                                            onSubmit={(e) =>
                                                handleDeleteLesson(e, lesson.id)
                                            }
                                        >
                                            <button
                                                type="submit"
                                                className="rounded bg-red-600 px-3 py-1 text-white transition hover:cursor-pointer hover:bg-red-700"
                                            >
                                                Delete
                                            </button>
                                        </form>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </AppLayout>
    );
}
