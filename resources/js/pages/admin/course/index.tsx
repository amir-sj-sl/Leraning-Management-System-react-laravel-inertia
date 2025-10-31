import { Link, useForm, usePage } from '@inertiajs/react';
import AppLayout from '../../../layouts/app-layout';
import { dashboard } from '../../../routes';
import { type BreadcrumbItem } from '../../../types';
export const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function index() {
    const { courses } = usePage<SharedData>().props;
    // console.log('salam');
    console.log(courses);

    /* Search Functionality */
    const { data, setData, post } = useForm({
        query: '',
    });
    const handleSearch = (e) => {
        e.preventDefault();
        console.log(data);
        post('/admin/course');
    };

    const { delete: destroy, processing } = useForm();
    function handleDelete(e, id) {
        e.preventDefault();
        if (confirm('Are you sure?')) {
            destroy(`/admin/course/${id}`);
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div>
                <div className="flex justify-between bg-secondary py-6">
                    <div className="ml-2">
                        <Link
                            className="mr-2 rounded-full bg-accent px-4 py-2 text-lg text-text-color hover:bg-accent-hover hover:text-text-color-hover active:bg-accent-active active:text-text-color-active"
                            href="/admin/course/create"
                        >
                            Create Course
                        </Link>
                        <Link
                            className="mr-2 rounded-full bg-accent px-4 py-2 text-lg text-text-color hover:bg-accent-hover hover:text-text-color-hover active:bg-accent-active active:text-text-color-active"
                            href="/admin/lesson/create"
                        >
                            Create Lesson
                        </Link>
                        <Link
                            className="mr-2 rounded-full bg-accent px-4 py-2 text-lg text-text-color hover:bg-accent-hover hover:text-text-color-hover active:bg-accent-active active:text-text-color-active"
                            href="/admin/categories"
                        >
                            Manage Categories
                        </Link>
                    </div>
                    <div>
                        <form onSubmit={handleSearch}>
                            <label htmlFor="" className="hidden">
                                search in Courses
                            </label>
                            <input
                                type="search"
                                placeholder="Search in Courses..."
                                onChange={(e) =>
                                    setData('query', e.target.value)
                                }
                            ></input>
                        </form>
                    </div>
                </div>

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
                                    Name
                                </th>
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent"
                                >
                                    Category
                                </th>
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent"
                                >
                                    Teacher
                                </th>
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent"
                                >
                                    Students Count
                                </th>
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent"
                                >
                                    Status
                                </th>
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
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent"
                                >
                                    Last Update
                                </th>
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-center text-sm font-semibold text-accent"
                                >
                                    Edit
                                </th>
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-center text-sm font-semibold text-accent"
                                >
                                    Delete
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-primary-hover text-secondary">
                            {courses.data.map((course) => (
                                <tr
                                    key={courses.id}
                                    className="h-2 hover:bg-primary-hover"
                                >
                                    <td className="px-2 py-1.5">
                                        <Link
                                            href={`/admin/course/${course.id}`}
                                        >
                                            {course.id}
                                        </Link>
                                    </td>
                                    <td className="px-2 py-1.5">
                                        <Link
                                            href={`/admin/course/${course.id}`}
                                        >
                                            {course.name}
                                        </Link>
                                    </td>
                                    <td className="px-2 py-1.5">
                                        <Link
                                            href={`/admin/category/${course.category_id}`}
                                        >
                                            {course.category.name}
                                        </Link>
                                    </td>
                                    <td className="px-2 py-1.5">
                                        <Link
                                            href={`/admin/user/${course.owner_id}`}
                                        >
                                            {course.owner.name}
                                        </Link>
                                    </td>
                                    <td className="px-2 py-1.5">
                                        {course.enrollments_count}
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
                                    <td className="px-2 py-1.5">
                                        {course.updated_at
                                            .slice(0, 19)
                                            .replace('T', ' at ')}
                                    </td>
                                    <td className="px-2 py-1.5 text-center">
                                        <a
                                            href={`/admin/course/${course.id}/edit`}
                                            type="submit"
                                            className="rounded bg-blue-600 px-3 py-1 text-white transition hover:cursor-pointer hover:bg-blue-700"
                                        >
                                            Edit
                                        </a>
                                    </td>
                                    <td className="px-2 py-1.5 text-center">
                                        <form
                                            onSubmit={(e) =>
                                                handleDelete(e, course.id)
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
                    <div>
                        {courses.links.map((link) =>
                            link.url ? (
                                <Link
                                    className={
                                        '${link.active ? "font-bold underline" : "text-blue-400"} mx-1 bg-amber-200 p-1 text-blue-800'
                                    }
                                    key={link.label}
                                    href={link.url}
                                    dangerouslySetInnerHTML={{
                                        __html: link.label,
                                    }}
                                />
                            ) : (
                                <span
                                    className="cursor-not-allowed text-gray-300"
                                    key={link.label}
                                    dangerouslySetInnerHTML={{
                                        __html: link.label,
                                    }}
                                ></span>
                            ),
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
