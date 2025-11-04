import { Link, router, useForm, usePage } from '@inertiajs/react';
import { Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';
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
    const {
        courses,
        search: initialSearch,
        sortDirection,
        sortField,
    } = usePage<SharedData>().props;
    // console.log('salam');
    console.log(courses);

    /* Search Functionality */
    const [search, setSearch] = useState(initialSearch || '');
    const handleSearch = (e) => {
        router.get(
            '/admin/course',
            { search },
            {
                preserveState: true,
                replace: true,
            },
        );
    };

    /* Sort Functionality */
    const handleSort = (sort) => {
        const newDirection =
            sortField == sort
                ? sortDirection === 'asc'
                    ? 'desc'
                    : 'asc'
                : 'asc';
        router.get(
            '/admin/course',
            { search, sortDirection: newDirection, sortField: sort },
            {
                preserveState: true,
                replace: true,
            },
        );
    };

    const renderSortArrow = (field) => {
        if (sortField != field) return null;
        return sortDirection == 'asc' ? ' ^' : ' ˇ';
    };

    /* Delete Functionality */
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
                <div className="flex-col justify-between bg-secondary px-2 py-6 sm:flex-row">
                    <div className="flex flex-wrap">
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
                        <form onSubmit={(e) => handleSearch(e)}>
                            <label htmlFor="" className="hidden">
                                search in Users
                            </label>
                            <input
                                className="mt-4 h-8 rounded-full"
                                type="search"
                                placeholder="Search in Users..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </form>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-primary-hover rounded-lg bg-primary text-sm shadow">
                        <thead className="bg-primary-active">
                            <tr>
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent hover:cursor-pointer"
                                    onClick={() => handleSort('id')}
                                >
                                    ID
                                    {renderSortArrow('id')}
                                </th>
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent hover:cursor-pointer"
                                    onClick={() => handleSort('name')}
                                >
                                    Name
                                    {renderSortArrow('name')}
                                </th>
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent hover:cursor-pointer"
                                    onClick={() => handleSort('category_name')}
                                >
                                    Category
                                    {renderSortArrow('category_name')}
                                </th>
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent hover:cursor-pointer"
                                    onClick={() => handleSort('owner_name')}
                                >
                                    Teacher
                                    {renderSortArrow('owner_name')}
                                </th>
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent hover:cursor-pointer"
                                    onClick={() =>
                                        handleSort('enrollments_count')
                                    }
                                >
                                    Students Count
                                    {renderSortArrow('enrollments_count')}
                                </th>
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent hover:cursor-pointer"
                                    onClick={() => handleSort('status')}
                                >
                                    Status
                                    {renderSortArrow('status')}
                                </th>
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent hover:cursor-pointer"
                                    onClick={() => handleSort('price')}
                                >
                                    Price
                                    {renderSortArrow('price')}
                                </th>
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent hover:cursor-pointer"
                                    onClick={() => handleSort('created_at')}
                                >
                                    Created At
                                    {renderSortArrow('created_at')}
                                </th>
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent hover:cursor-pointer"
                                    onClick={() => handleSort('updated_at')}
                                >
                                    Last Update
                                    {renderSortArrow('updated_at')}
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
                                        <form
                                            action={`/admin/course/${course.id}/edit`}
                                        >
                                            <button
                                                type="submit"
                                                className="rounded bg-blue-600 px-3 py-1 text-white transition hover:cursor-pointer hover:bg-blue-700"
                                            >
                                                <Pencil />
                                            </button>
                                        </form>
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
                                                <Trash2 />
                                            </button>
                                        </form>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div className="my-2 flex flex-wrap text-center">
                        {courses.links.map((link) =>
                            link.url ? (
                                <Link
                                    className={`mx-1 block h-8 min-w-8 rounded-xl px-2 py-1 hover:bg-secondary-hover hover:text-accent-hover active:bg-secondary-active active:text-accent-active ${
                                        link.active
                                            ? 'bg-accent font-bold text-secondary'
                                            : 'bg-secondary text-accent'
                                    } `}
                                    key={link.label}
                                    href={link.url}
                                    dangerouslySetInnerHTML={{
                                        __html: link.label,
                                    }}
                                />
                            ) : (
                                <span
                                    className="mx-1 block h-8 min-w-8 cursor-not-allowed rounded-xl bg-gray-300 px-2 py-1 text-secondary-active"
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
