export default function LessonCard({ lesson, key }) {
    return (
        <div className="group min-h-48 rounded-xl bg-secondary p-6 text-accent outline-1 -outline-offset-8 outline-primary hover:cursor-pointer hover:bg-secondary-hover hover:text-accent-hover hover:outline-accent-hover active:bg-secondary-active active:text-accent-active active:outline-accent-active">
            <p className="mx-6 text-right text-3xl font-bold text-primary">
                {lesson.order}
            </p>
            <p className="pb-4 text-xl font-black text-primary group-hover:text-primary-hover group-active:text-primary-active">
                {lesson.name}
            </p>
            <p>{lesson.description}</p>
        </div>
    );
}
