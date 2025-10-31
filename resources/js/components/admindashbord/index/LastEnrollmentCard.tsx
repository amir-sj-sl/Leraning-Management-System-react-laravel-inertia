import { useState } from 'react';

export default function ({ enrolment }) {
    const [showMore, setShowMore] = useState(false);
    const clickShowMoreHandle = () => {
        setShowMore(!showMore);
        console.log(showMore);
    };

    return (
        <div
            className="mx-4 flex w-full rounded-3xl bg-primary px-4 py-2 text-sm text-secondary"
            key={enrolment.id}
        >
            {/* Visible Info */}
            <div className="w-1/2">
                <p>
                    <span className="text-text-color-hover">
                        Student Name:{' '}
                    </span>
                    <span>{enrolment.user.name}</span>
                </p>

                <p>
                    <span className="text-text-color-hover">Course:</span>{' '}
                    <span>{enrolment.course.name}</span>
                </p>
                <p>
                    <span className="text-text-color-hover">
                        Enrollment Time:
                    </span>{' '}
                    <span>
                        {enrolment.created_at.slice(0, 19).replace('T', ' at ')}
                    </span>
                </p>
            </div>

            {/* Hidden Info */}
            {showMore == true && (
                <div className="transition-all">
                    <p>
                        <span className="text-text-color-hover">Price:</span>{' '}
                        <span>{enrolment.course.price}</span>
                    </p>
                    <p>
                        <span className="text-text-color-hover">Email: </span>
                        <span>{enrolment.user.email}</span>
                    </p>
                    <p>
                        <span className="text-text-color-hover">Teacher: </span>
                        <span>{enrolment.course.owner.name}</span>
                    </p>
                </div>
            )}
            <button onClick={clickShowMoreHandle} className="mx-auto">
                {' '}
                Show {showMore == true ? 'less' : 'more'}{' '}
            </button>
        </div>
    );
}
