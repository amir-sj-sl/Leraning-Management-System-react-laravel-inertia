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
        description: '',
    });

    function handleSubmit(e) {
        e.preventDefault();
        post('/admin/category/store');
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <main className="h-full bg-primary px-12">
                <div className="my-4 border-b border-secondary py-4">
                    <h1 className="py-2 text-4xl text-secondary">
                        Create Category
                    </h1>
                    <p className="text-secondary">
                        Pleases Create Category Information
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
                            <label
                                htmlFor="description"
                                className="text-text-color"
                            >
                                Description{' '}
                            </label>
                            <textarea
                                className="bg-primary text-secondary focus:bg-primary-hover"
                                rows={5}
                                name="description"
                                id="description"
                                value={data.description}
                                onChange={(e) =>
                                    setData('description', e.target.value)
                                }
                                required
                            />
                            {errors.description && (
                                <div className="text-red-600">
                                    *{errors.description}
                                </div>
                            )}
                        </div>

                        <button
                            className="rounded-2xl bg-accent px-2 py-1 text-primary hover:cursor-pointer hover:bg-accent-hover hover:text-primary-hover active:bg-accent-active active:text-primary-active"
                            type="submit"
                            disabled={processing}
                        >
                            Create Category
                        </button>
                    </div>
                </form>
            </main>
        </AppLayout>
    );
}
