import { CircleChevronLeft, CircleChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function ({ enrolment }) {
    const [showMore, setShowMore] = useState(false);
    const clickShowMoreHandle = () => {
        setShowMore(!showMore);
    };

    return (
        <div
            className="flex w-full flex-wrap justify-between rounded-2xl bg-primary px-4 py-2 text-sm text-secondary"
            key={enrolment.id}
        >
            {/* Visible Info */}
            <div className="">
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
                <div className="">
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
            <button
                onClick={clickShowMoreHandle}
                className="mr-0 hover:cursor-pointer"
            >
                {showMore == true ? (
                    <CircleChevronLeft />
                ) : (
                    <CircleChevronRight />
                )}{' '}
            </button>
        </div>
    );
}
