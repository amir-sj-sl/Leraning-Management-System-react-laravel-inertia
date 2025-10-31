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

export default function create() {
    const { courses } = usePage<SharedData>().props;
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        description: '',
        content: '',
        course_id: '',
        order: '',
    });

    //console.log()
    function handleSubmit(e) {
        e.preventDefault();
        //console.log('hi')
        post('/admin/lesson/store');
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <main className="h-full bg-primary px-12">
                <div className="my-4 border-b border-secondary py-4">
                    <h1 className="py-2 text-4xl text-secondary">
                        Create Lesson
                    </h1>
                    <p className="text-secondary">
                        Pleases Enter Lesson Information
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="mb-4 bg-secondary px-6 py-4"
                >
                    <div className="max-w-1/2">
                        <div className="flex flex-col pb-4">
                            <label htmlFor="name" className="text-text-color">
                                Name{' '}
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

                        <div className="flex flex-col pb-4">
                            <label
                                htmlFor="course_id"
                                className="text-text-color"
                            >
                                Course{' '}
                            </label>
                            <select
                                className="bg-primary text-secondary focus:bg-primary-hover"
                                name="course_id"
                                id="course_id"
                                value={data.course_id}
                                onChange={(e) =>
                                    setData('course_id', e.target.value)
                                }
                                required
                            >
                                <option
                                    value=""
                                    className="bg-primary text-secondary hover:bg-primary-hover"
                                >
                                    Select Course
                                </option>
                                {courses &&
                                    courses.map((course) => (
                                        <option
                                            className="bg-primary text-secondary hover:bg-primary-hover"
                                            key={course.id}
                                            value={course.id}
                                        >
                                            {course.name} (ID {course.id})
                                        </option>
                                    ))}
                            </select>
                            {errors.course_id && (
                                <div className="text-red-600">
                                    *{errors.course_id}
                                </div>
                            )}
                        </div>

                        <div className="flex flex-col pb-4">
                            <label htmlFor="order" className="text-text-color">
                                Order{' '}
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
                                htmlFor="content"
                                className="text-text-color"
                            >
                                Content Link{' '}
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
                            className="rounded-2xl bg-accent px-2 py-1 text-primary hover:cursor-pointer hover:bg-accent-hover hover:text-primary-hover active:bg-accent-active active:text-primary-active"
                            type="submit"
                            disabled={processing}
                        >
                            Create Course
                        </button>
                    </div>
                </form>
            </main>
        </AppLayout>
    );
}
