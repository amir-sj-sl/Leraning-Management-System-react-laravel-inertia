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
    const { users, categories, course } = usePage<SharedData>().props;
    //console.log(usePage().props)
    const { data, setData, patch, processing, errors } = useForm({
        name: course.name,
        description: course.description,
        price: course.price,
        category_id: course.category_id,
        status: course.status,
        owner_id: course.owner_id,
    });

    function handleSubmit(e) {
        e.preventDefault();
        //console.log('hi')
        patch(`/admin/course/${course.id}/update`);
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <main className="h-full bg-primary px-12">
                <div className="my-4 border-b border-secondary py-4">
                    <h1 className="py-2 text-4xl text-secondary">
                        Edit Course
                    </h1>
                    <p className="text-secondary">
                        Pleases Edit Course Information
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
                                Description:{' '}
                            </label>
                            <textarea
                                className="bg-primary text-secondary focus:bg-primary-hover"
                                name="description"
                                id="description"
                                rows={5}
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

                        <div className="flex flex-col pb-4">
                            <label htmlFor="price" className="text-text-color">
                                Price:{' '}
                            </label>
                            <input
                                className="bg-primary text-secondary focus:bg-primary-hover"
                                type="number"
                                name="price"
                                id="price"
                                value={data.price}
                                onChange={(e) =>
                                    setData('price', e.target.value)
                                }
                                required
                            />
                            {errors.price && (
                                <div className="text-red-600">
                                    *{errors.price}
                                </div>
                            )}
                        </div>

                        <div className="flex flex-col pb-4">
                            <label
                                htmlFor="category_id"
                                className="text-text-color"
                            >
                                Category id:{' '}
                            </label>
                            <select
                                className="bg-primary text-secondary focus:bg-primary-hover"
                                name="category_id"
                                id="category_id"
                                value={data.category_id}
                                onChange={(e) =>
                                    setData('category_id', e.target.value)
                                }
                            >
                                <option
                                    value=""
                                    className="bg-primary text-secondary focus:bg-primary-hover"
                                >
                                    Select Category
                                </option>
                                {categories &&
                                    categories.map((category) => (
                                        <option
                                            className="bg-primary text-secondary focus:bg-primary-hover"
                                            key={category.id}
                                            value={category.id}
                                        >
                                            {category.name} (ID: {category.id})
                                        </option>
                                    ))}
                            </select>
                            {errors.category_id && (
                                <div className="text-red-600">
                                    *{errors.category_id}
                                </div>
                            )}
                        </div>

                        <div className="flex flex-col pb-4">
                            <label
                                htmlFor="owner_id"
                                className="text-text-color"
                            >
                                Teacher-Admin:{' '}
                            </label>
                            <select
                                className="bg-primary text-secondary hover:bg-primary-hover"
                                name="owner_id"
                                id="owner_id"
                                value={data.owner_id}
                                onChange={(e) =>
                                    setData('owner_id', e.target.value)
                                }
                            >
                                <option
                                    value=""
                                    className="bg-primary text-secondary hover:bg-primary-hover"
                                >
                                    Select Teacher
                                </option>
                                {users &&
                                    users.map((user) => (
                                        <option
                                            key={user.id}
                                            value={user.id}
                                            className="bg-primary text-secondary hover:bg-primary-hover"
                                        >
                                            {user.name} (ID: {user.id})
                                        </option>
                                    ))}
                            </select>
                            {errors.owner_id && (
                                <div className="text-red-600">
                                    *{errors.owner_id}
                                </div>
                            )}
                        </div>

                        <div className="flex flex-col pb-4">
                            <label htmlFor="status" className="text-text-color">
                                Status:{' '}
                            </label>
                            <select
                                className="bg-primary text-secondary hover:bg-primary-hover"
                                name="status"
                                id="status"
                                value={data.status}
                                onChange={(e) =>
                                    setData('status', e.target.value)
                                }
                            >
                                <option
                                    value=""
                                    className="bg-primary text-secondary hover:bg-primary-hover"
                                >
                                    Select Status
                                </option>
                                {['published', 'draft', 'inactive'].map(
                                    (status) => (
                                        <option
                                            key={status}
                                            value={status}
                                            className="bg-primary text-secondary hover:bg-primary-hover"
                                        >
                                            {status}
                                        </option>
                                    ),
                                )}
                            </select>
                            {errors.status && (
                                <div className="text-red-600">
                                    *{errors.status}
                                </div>
                            )}
                        </div>

                        <button
                            className="rounded-2xl bg-accent px-2 py-1 text-primary hover:cursor-pointer hover:bg-accent-hover hover:text-primary-hover active:bg-accent-active active:text-primary-active"
                            type="submit"
                            disabled={processing}
                        >
                            Edit Course
                        </button>
                    </div>
                </form>
            </main>
        </AppLayout>
    );
}
