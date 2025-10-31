import AppLayout from '@/layouts/app-layout';
import { SharedData } from '@/types';
import { useForm, usePage } from '@inertiajs/react';
import { breadcrumbs } from '../create';

export default function edit() {
    const { lesson } = usePage<SharedData>().props;
    //console.log(usePage().props)
    const { data, setData, patch, processing, errors } = useForm({
        name: lesson.name,
        description: lesson.description,
        content: lesson.content,
        course_id: lesson.course_id,
        order: lesson.order,
    });

    function handleSubmit(e) {
        e.preventDefault();
        //console.log('hi')
        patch(`/admin/lesson/${lesson.id}/update`);
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <main className="h-full bg-primary px-12">
                <div className="my-4 border-b border-secondary py-4">
                    <h1 className="py-2 text-4xl text-secondary">
                        Edit Lesson
                    </h1>
                    <p className="text-secondary">
                        Pleases Edit Lesson Information
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="mb-4 bg-secondary px-6 py-4"
                >
                    <div className="max-w-1/2">
                        <div className="flex flex-col pb-4">
                            <label className="text-text-color" htmlFor="name">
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
                                className="text-text-color"
                                htmlFor="description"
                            >
                                Description:{' '}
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

                        <div className="flex flex-col pb-4">
                            <label className="text-text-color" htmlFor="order">
                                Order:{' '}
                            </label>
                            <input
                                className="bg-primary text-secondary focus:bg-primary-hover"
                                type="number"
                                name="order"
                                id="order"
                                value={data.order}
                                onChange={(e) =>
                                    setData('order', e.target.value)
                                }
                                min="1"
                                required
                            />
                            {errors.order && (
                                <div className="text-red-600">
                                    *{errors.order}
                                </div>
                            )}
                        </div>

                        <div className="flex flex-col pb-4">
                            <label
                                className="text-text-color"
                                htmlFor="content"
                            >
                                Content Link:{' '}
                            </label>
                            <input
                                className="bg-primary text-secondary focus:bg-primary-hover"
                                type="url"
                                name="content"
                                id="content"
                                value={data.content}
                                onChange={(e) =>
                                    setData('content', e.target.value)
                                }
                                required
                            />
                            {errors.content && (
                                <div className="text-red-600">
                                    *{errors.content}
                                </div>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-2xl bg-accent px-2 py-1 text-primary hover:cursor-pointer hover:bg-accent-hover hover:text-primary-hover active:bg-accent-active active:text-primary-active"
                        >
                            Edit Lesson
                        </button>
                    </div>
                </form>
            </main>
        </AppLayout>
    );
}
