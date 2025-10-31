import OurCourseCard from '@/components/landingpage/OurCourseCard';
import Layout from '@/components/Layout';
import { type SharedData } from '@/types';
import { /* Head,*/ Head, Link, usePage } from '@inertiajs/react';

export default function index() {
    const { courses } = usePage<SharedData>().props;
    const coursesData = courses.data || [];
    console.log(courses);

    const { auth } = usePage<SharedData>().props;
    // const userRole = auth.user.role
    console.log(auth);
    // console.log(userRole)
    return (
        <main className="mx-auto max-w-[1440px] px-8 py-8 sm:px-24 sm:py-16">
            <Head title="Courses" />
            <h1 className="pb-3 text-4xl text-secondary">Our Courses</h1>
            <p className="pb-8 text-secondary">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga
                dolorum laudantium blanditiis dicta laborum nihil, in aliquam
                nemo assumenda numquam non quas corporis consequuntur, veniam,
                tenetur quibusdam reiciendis modi mollitia?
            </p>
            <div className="grid h-full w-full justify-stretch justify-items-center gap-12 lg:grid-cols-2 lg:grid-rows-3">
                {coursesData.map((course) => (
                    <OurCourseCard course={course} />
                ))}
            </div>

            <div>
                {courses.links.map((link) =>
                    link.url ? (
                        <Link
                            className={
                                '${link.active ? "font-bold underline" : "text-blue-400"} mx-1 bg-amber-200 p-1 text-blue-800'
                            }
                            key={link.label}
                            href={link.url}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    ) : (
                        <span
                            className="cursor-not-allowed text-gray-300"
                            key={link.label}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        ></span>
                    ),
                )}
            </div>
        </main>
    );
}

index.layout = (page) => <Layout children={page} />;
