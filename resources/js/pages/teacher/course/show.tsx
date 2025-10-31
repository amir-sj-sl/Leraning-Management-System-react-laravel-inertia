import { destroy } from '@/routes/profile';
import { type SharedData } from '@/types';
import { /* Head, Link,  */usePage, useForm } from '@inertiajs/react';
import React from 'react'

export default function show() {
        const { course } = usePage<SharedData>().props;
        const { lessons } = usePage<SharedData>().props;
        const  { delete: destroy, processing } = useForm()

        function handleDelete(e) {
          e.preventDefault()
          if ( confirm ("Are you sure?") ) {
            destroy(`/teacher/course/${course.id}`)
          }
        }

  return (
    <>
      <div>
        <p>Name: { course.name }</p>
        <p>Price: { course.price }</p>
        {/* <p>Teacher: { course.owner_id.name }</p> */}
        <p>Description: { course.description }</p>
      </div>

      <div>
        <form onSubmit={handleDelete}>
          <button type='submit'>Delee Course</button>
        </form>
      </div>

      <div>
        {lessons.map
            ( (lesson, _) => (
                <div>
                    <h2 key={_}>name: {lesson.name}</h2>
                </div>
            ))
        }
      </div>

    </>
  )
}
