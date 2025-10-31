import OurCourseCard from './OurCourseCard';

export default function OurCourse(ourCourse) {
    // console.log(ourCourse)
    const ourCourseList = ourCourse.ourCourse;

    return (
        <div className="">
            <h1 className="pb-3 text-2xl text-secondary sm:text-4xl">
                Our Courses
            </h1>
            <p className="pb-8 text-secondary">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga
                dolorum laudantium blanditiis dicta laborum nihil, in aliquam
                nemo assumenda numquam non quas corporis consequuntur, veniam,
                tenetur quibusdam reiciendis modi mollitia?
            </p>
            <div className="grid h-full w-full justify-stretch justify-items-center gap-12 lg:grid-cols-2 lg:grid-rows-3">
                {ourCourseList.map((course) => (
                    <OurCourseCard course={course} />
                ))}
            </div>
        </div>
    );
}
