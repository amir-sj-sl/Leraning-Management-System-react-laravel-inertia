import AppLayout from '@/layouts/app-layout';
import { type SharedData } from '@/types';
import { Link, useForm, usePage } from '@inertiajs/react';
import { breadcrumbs } from '.';

export default function show() {
    const { category, courses } = usePage<SharedData>().props;
    console.log(category);
    console.log(courses);

    const { delete: destroy, processing } = useForm();

    function handleDelete(e) {
        e.preventDefault();
        if (confirm('Are you sure?')) {
            destroy(`/admin/category/${category.id}`);
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <main className="h-full bg-primary px-12">
                <div className="my-4 border-b border-secondary py-4">
                    <h1 className="py-2 text-4xl text-secondary">
                        Category Info
                    </h1>
                    <p className="text-secondary">blah blah</p>
                </div>

                <div className="mb-4 flex flex-col bg-secondary px-6 py-4">
                    <div className="mb-4 flex">
                        <div className="flex-2">
                            <div className="mb-2 text-2xl">
                                <span className="text-accent">Name: </span>{' '}
                                <span className="text-text-color">
                                    {category.name}
                                </span>
                            </div>
                            <div>
                                <span className="text-accent">ID</span>:{' '}
                                <span className="text-text-color">
                                    {category.id}
                                </span>
                            </div>
                            {/* <div>
                                <span className="text-accent">
                                    Enrollments:
                                </span>
                                :{' '}
                                <span className="text-text-color">
                                    {category.enrollments_count}
                                </span>
                            </div> */}
                            <div>
                                <span className="text-accent">
                                    Description: <br />
                                </span>
                                <span className="text-text-color">
                                    {category.description}
                                </span>
                            </div>
                            <div>
                                <span className="text-accent">
                                    Create Time:{' '}
                                </span>
                                :{' '}
                                <span className="text-text-color">
                                    {category.created_at
                                        .slice(0, 19)
                                        .replace('T', ' at ')}
                                </span>
                            </div>
                            <div>
                                <span className="text-accent">
                                    Last Update Time:
                                </span>{' '}
                                <span className="text-text-color">
                                    {category.updated_at
                                        .slice(0, 19)
                                        .replace('T', ' at ')}
                                </span>
                            </div>
                        </div>
                        {/* 
                        <div className="flex-1">
                            <img src={category.image_url} alt="" />
                        </div> */}
                    </div>

                    <div className="flex gap-2">
                        <form onSubmit={handleDelete}>
                            <button
                                type="submit"
                                className="rounded-2xl bg-accent px-6 py-1 text-text-color hover:cursor-pointer hover:bg-accent-hover hover:text-text-color-hover active:bg-accent-active active:text-text-color-active"
                            >
                                Delete Category
                            </button>
                        </form>

                        <a
                            href={`/admin/category/${category.id}/edit`}
                            className="rounded-2xl bg-accent px-6 py-1 text-text-color hover:cursor-pointer hover:bg-accent-hover hover:text-text-color-hover active:bg-accent-active active:text-text-color-active"
                        >
                            Edit Category
                        </a>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <div className="my-4 border-b border-secondary py-4">
                        <h2 className="text-4xl text-secondary">Courses</h2>
                    </div>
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
                                    Name
                                </th>
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent"
                                >
                                    Status
                                </th>
                                {/* <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent"
                                >
                                    Enrollments
                                </th> */}
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent"
                                >
                                    Price
                                </th>
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent"
                                >
                                    Created At
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-primary-hover text-secondary">
                            {courses.data.map((course) => (
                                <tr
                                    key={course.id}
                                    className="h-2 hover:bg-primary-hover"
                                >
                                    <td className="px-2 py-1.5">{course.id}</td>
                                    <td className="px-2 py-1.5">
                                        <Link
                                            href={`/admin/course/${course.id}`}
                                        >
                                            {course.name}
                                        </Link>
                                    </td>
                                    <td className="px-2 py-1.5">
                                        {course.status}
                                    </td>
                                    <td className="px-2 py-1.5">
                                        {course.price}
                                    </td>
                                    <td className="px-2 py-1.5">
                                        {course.created_at
                                            .slice(0, 19)
                                            .replace('T', ' at ')}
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
