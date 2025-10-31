import { type SharedData } from '@/types';
import { /* Head,*/ Link,  usePage } from '@inertiajs/react';
import React from 'react';

export default function index() {
    const { courses } = usePage<SharedData>().props;
    const coursesData = courses.data
    console.log(courses)

  return (
    <>
        <p>salam gol</p>
        
        {coursesData.map
            ( (course, _) => (
                <div>
                    <Link href={`/course/${course.id}`}>
                        <h2 key={_}>name: {course.name}</h2>
                        <h2>price: {course.price}</h2>
                    </Link>
                </div>
            ))
        }
        <div>
            {
                courses.links.map( link => (
                    link.url?
                        <Link className={'p-1 mx-1 bg-amber-200 ${link.active ? "font-bold text-blue-800 underline" : "text-blue-400"}'}
                            key={link.lable}
                            href={link.url}
                            dangerouslySetInnerHTML={{__html: link.lable}}
                        />
                        :
                        <span
                            className='cursor-not-allowed text-gray-300'
                            key={link.lable}
                            dangerouslySetInnerHTML={{__html: link.lable}}
                        >

                        </span>

                ))
            }
        </div>
    </>
  )
}
