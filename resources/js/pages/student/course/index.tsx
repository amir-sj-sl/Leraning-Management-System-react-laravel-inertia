import Footer from '@/components/Footer';
import Header from '@/components/Header';
import OurCourseCard from '@/components/landingpage/OurCourseCard';
import { type SharedData } from '@/types';
import { /* Head,*/ Link,  usePage } from '@inertiajs/react';
import React from 'react';

export default function index() {
    const { courses, auth } = usePage<SharedData>().props;
    console.log(courses)


  return (
    <main className='h-screen bg-primary'>
        <div className='h-1/10'>
            <Header auth={auth}/>
        </div>

        <div className='bg-primary px-12 py-16'>
            <h1 className='text-4xl text-secondary pb-3'>Your Enrolled Courses</h1>
            <p className='text-secondary pb-8'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga dolorum laudantium blanditiis dicta laborum nihil, in aliquam nemo assumenda numquam non quas corporis consequuntur,  veniam, tenetur quibusdam reiciendis modi mollitia?</p>
            <div className='grid grid-cols-2 gap-12 justify-items-center justify-stretch w-full h-full px-24'>
                {courses.map( course => <OurCourseCard course={course} /> )}
            </div>
        </div>
        
        <Footer />
    </main>
  )
}
