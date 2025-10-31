import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { SharedData, type BreadcrumbItem } from '@/types';
import { useForm, usePage } from '@inertiajs/react';

export const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function edit() {
    const { roles } = usePage<SharedData>().props;
    //console.log(usePage().props)
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        role: '',
        password: '',
    });

    function handleSubmit(e) {
        e.preventDefault();
        //console.log('hi')
        post('/admin/user/store');
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <main className="h-full bg-primary px-12">
                <div className="my-4 border-b border-secondary py-4">
                    <h1 className="py-2 text-4xl text-secondary">Edit User</h1>
                    <p className="text-secondary">
                        Pleases Edit User Information
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="mb-4 bg-secondary px-6 py-4"
                >
                    <div className="max-w-1/2">
                        <div className="flex flex-col pb-4">
                            <label htmlFor="name" className="text-text-color">
                                Name:{' '}
                            </label>
                            <input
                                className="bg-primary text-secondary focus:bg-primary-hover"
                                type="text"
                                name="name"
                                id="name"
                                value={data.name}
                                onChange={(e) =>
                                    setData('name', e.target.value)
                                }
                                required
                            />
                            {errors.name && (
                                <div className="text-red-600">
                                    *{errors.name}
                                </div>
                            )}
                        </div>

                        <div className="flex flex-col pb-4">
                            <label htmlFor="email" className="text-text-color">
                                Email:{' '}
                            </label>
                            <input
                                className="bg-primary text-secondary focus:bg-primary-hover"
                                type="email"
                                name="email"
                                id="email"
                                value={data.email}
                                onChange={(e) =>
                                    setData('email', e.target.value)
                                }
                                required
                            />
                            {errors.email && (
                                <div className="text-red-600">
                                    *{errors.email}
                                </div>
                            )}
                        </div>

                        <div className="flex flex-col pb-4">
                            <label
                                htmlFor="password"
                                className="text-text-color"
                            >
                                Password:{' '}
                            </label>
                            <input
                                className="bg-primary text-secondary focus:bg-primary-hover"
                                type="password"
                                name="password"
                                id="password"
                                value={data.password}
                                onChange={(e) =>
                                    setData('password', e.target.value)
                                }
                                required
                            />
                            {errors.email && (
                                <div className="text-red-600">
                                    *{errors.email}
                                </div>
                            )}
                        </div>

                        <div className="flex flex-col pb-4">
                            <label htmlFor="role" className="text-text-color">
                                Role:{' '}
                            </label>
                            <select
                                className="bg-primary text-secondary focus:bg-primary-hover"
                                name="role"
                                id="role"
                                value={data.role}
                                onChange={(e) =>
                                    setData('role', e.target.value)
                                }
                                required
                            >
                                <option
                                    value=""
                                    className="bg-primary text-secondary focus:bg-primary-hover"
                                >
                                    Select Role
                                </option>
                                {roles &&
                                    roles.map((role) => (
                                        <option
                                            className="bg-primary text-secondary focus:bg-primary-hover"
                                            value={role}
                                        >
                                            {role}
                                        </option>
                                    ))}
                            </select>
                            {errors.role && (
                                <div className="text-red-600">
                                    *{errors.role}
                                </div>
                            )}
                        </div>

                        <button
                            className="rounded-2xl bg-accent px-2 py-1 text-primary hover:cursor-pointer hover:bg-accent-hover hover:text-primary-hover active:bg-accent-active active:text-primary-active"
                            type="submit"
                            disabled={processing}
                        >
                            Create User
                        </button>
                    </div>
                </form>
            </main>
        </AppLayout>
    );
}
