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
    const { users } = usePage<SharedData>().props;
    // console.log('salam');
    console.log(users);

    /* Search Functionality */
    const { data, setData, post } = useForm({
        query: '',
    });

    const handleSearch = (e) => {
        e.preventDefault();
        console.log(data);
        post('/admin/users');
    };

    const { delete: destroy, processing } = useForm();

    function handleDelete(e, id) {
        e.preventDefault();
        if (confirm('Are you sure?')) {
            destroy(`/admin/user/${id}`);
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="h-full bg-primary-active">
                <div className="flex justify-between bg-secondary py-6">
                    <div className="ml-2">
                        <Link
                            className="mr-2 rounded-full bg-accent px-4 py-2 text-lg text-text-color hover:bg-accent-hover hover:text-text-color-hover active:bg-accent-active active:text-text-color-active"
                            href="/admin/user/create"
                        >
                            Create New User
                        </Link>
                        <Link
                            href="/admin/users/reports"
                            className="rounded-full bg-accent px-4 py-2 text-lg text-text-color hover:bg-accent-hover hover:text-text-color-hover active:bg-accent-active active:text-text-color-active"
                        >
                            Users Reports
                        </Link>
                    </div>
                    <div>
                        <form onSubmit={handleSearch}>
                            <label htmlFor="" className="hidden">
                                search in Users
                            </label>
                            <input
                                type="search"
                                placeholder="Search in Users..."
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
                                    Email
                                </th>
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent"
                                >
                                    Role
                                </th>
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent"
                                >
                                    Enrolled Course
                                </th>
                                <th
                                    scope="col"
                                    className="px-2 py-1.5 text-left text-sm font-semibold text-accent"
                                >
                                    Member Since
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
                            {users.data.map((user) => (
                                <tr
                                    key={user.id}
                                    className="h-2 hover:bg-primary-hover"
                                >
                                    <td className="px-2 py-1.5">
                                        <Link href={`/admin/user/${user.id}`}>
                                            {user.id}
                                        </Link>
                                    </td>
                                    <td className="px-2 py-1.5">
                                        <Link href={`/admin/user/${user.id}`}>
                                            {user.name}
                                        </Link>
                                    </td>
                                    <td className="px-2 py-1.5">
                                        <Link>{user.email}</Link>
                                    </td>
                                    <td className="px-2 py-1.5">
                                        <Link>{user.role}</Link>
                                    </td>
                                    <td className="px-2 py-1.5">
                                        {user.enrollments_count}
                                    </td>

                                    <td className="px-2 py-1.5">
                                        {user.created_at
                                            .slice(0, 19)
                                            .replace('T', ' at ')}
                                    </td>

                                    <td className="px-2 py-1.5 text-center">
                                        <a
                                            href={`/admin/user/${user.id}/edit`}
                                            type="submit"
                                            className="rounded bg-blue-600 px-3 py-1 text-white transition hover:cursor-pointer hover:bg-blue-700"
                                        >
                                            Edit
                                        </a>
                                    </td>
                                    <td className="px-2 py-1.5 text-center">
                                        <form
                                            onSubmit={(e) =>
                                                handleDelete(e, user.id)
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
                        {users.links.map((link) =>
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
