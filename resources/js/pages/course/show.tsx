import Layout from '@/components/Layout';
import LessonCard from '@/components/LessonCard';
import { type SharedData } from '@/types';
import { /* Head, */ Head, Link, useForm, usePage } from '@inertiajs/react';

export default function show() {
    const { course, lessons, auth, crudAccess, isEnrolled } =
        usePage<SharedData>().props;
    const { post, processing } = useForm({
        course_id: course.id,
    });

    // console.log(isEnrolled);

    function handleBuyButton(e) {
        e.preventDefault();
        post('/enrollment');
    }

    return (
        <main className="mx-auto max-w-[1440px] px-8 py-8 text-secondary sm:px-24 sm:py-16">
            <Head title={`${course.name}`} />
            {/* Course Info (Name & Desc) Section */}
            <div className="flex w-full flex-col border-b border-b-secondary py-15 max-md:gap-6 md:flex-row">
                <h1 className="mt-auto flex-1 text-5xl font-bold text-secondary">
                    {course.name}
                </h1>
                <p className="flex-1 text-lg text-accent">
                    {course.description}
                </p>
            </div>

            {/* Course Image */}
            <div className="w-full py-15">
                <img
                    src={course.image_url}
                    alt=""
                    className="w-full rounded-3xl"
                />
            </div>

            {/* Course Info */}
            <div className="mb-8 flex w-full flex-col">
                <h3 className="text-3xl">{course.name}</h3>
                <p>
                    By{' '}
                    <Link>
                        <span className="font-bold text-accent">
                            {course.owner.name}
                        </span>
                    </Link>
                </p>
                <p>
                    From{' '}
                    <Link>
                        <span className="font-bold text-accent">
                            {course.category.name}
                        </span>
                    </Link>
                </p>
            </div>

            {/* Enroll */}
            {auth.user ? (
                !isEnrolled ? (
                    <form
                        onSubmit={handleBuyButton}
                        className="my-6 block h-8 max-w-100 rounded-full bg-accent text-center text-lg text-primary hover:bg-accent-hover hover:text-primary-hover active:bg-accent-active active:text-primary-active md:text-xl"
                    >
                        <button type="submit" className="hover:cursor-pointer">
                            Enroll Course ${course.price}
                        </button>
                    </form>
                ) : null
            ) : (
                <a
                    href="/login"
                    className="my-6 block h-8 max-w-100 rounded-full bg-accent text-center text-xl text-primary hover:bg-accent-hover hover:text-primary-hover active:bg-accent-active active:text-primary-active"
                >
                    Log in & Enroll Course (${course.price})
                </a>
            )}

            {/* CRUD */}
            {crudAccess && (
                <Link
                    href={`/admin/course/${course.id}`}
                    className="my-6 block h-8 max-w-100 rounded-full bg-accent text-center text-xl text-primary hover:bg-accent-hover hover:text-primary-hover active:bg-accent-active active:text-primary-active"
                >
                    Open Course in Dashboard
                </Link>
            )}

            {/* Lessons Section */}
            <div className="grid gap-12 py-12 lg:grid-cols-2">
                {isEnrolled == true || crudAccess == true
                    ? lessons.map((lesson, key) => (
                          <Link href={`/lesson/${lesson.id}`}>
                              <LessonCard lesson={lesson} key={key} />
                          </Link>
                      ))
                    : lessons.map((lesson, key) => (
                          <div>
                              <LessonCard lesson={lesson} key={key} />
                          </div>
                      ))}
            </div>
        </main>
    );
}

show.layout = (page) => <Layout children={page} />;
