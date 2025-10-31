import TestiomonialsCard from './TestiomonialsCard';

export default function Testiomonials() {
    const testiomonialsData = [
        {
            author: 'Sarah K.',
            text: "This platform completely transformed my approach to learning. The structured yet flexible courses allowed me to balance my full-time job with upskilling. I started the 'Digital Marketing' course as a beginner, and within six months, I managed to land a new job with a significant pay raise. The expert instructors and the practical projects gave me the confidence I needed. I'm not just a student; I'm a success story.",
        },
        {
            author: 'David Chen',
            text: "As a busy project manager, I needed a solution that was both efficient and effective. The micro-lessons and mobile app meant I could learn during my commute. What truly stood out was the quality of the content—it was directly applicable to my daily work challenges. The community forum was also invaluable for getting feedback. This isn't just an LMS; it's a strategic career partner.",
        },
        {
            author: 'Maria Rodriguez',
            text: "I've tried several online learning platforms, but none offered the perfect blend of depth and engagement. The interactive quizzes and real-world case studies here made complex concepts stick. The support from the mentors was exceptional; they were always there to guide me. Earning the certificate wasn't just about a document; it was about truly mastering a new skill set that I now use to freelance.",
        },
        {
            author: 'James & Sophie',
            text: "We were looking for a reliable platform to train our remote team effectively. The comprehensive reporting dashboard allowed us to track everyone's progress with ease, and the variety of courses meant we could address different skill gaps in one place. Our team's performance and morale have seen a noticeable boost. This has been the most impactful investment in our team's development we've ever made.",
        },
    ];
    return (
        <div className="text-secondary">
            <h1 className="pb-3 text-2xl sm:text-4xl">Our Testiomonials</h1>
            <p className="pb-8">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga
                dolorum laudantium blanditiis dicta laborum nihil, in aliquam
                nemo assumenda numquam non quas corporis consequuntur, veniam,
                tenetur quibusdam reiciendis modi mollitia?
            </p>
            <div className="grid h-full w-full grid-cols-1 justify-stretch justify-items-center gap-12 sm:grid-cols-2 sm:grid-rows-2">
                {testiomonialsData.map((testiomonialData) => (
                    <TestiomonialsCard testiomonialData={testiomonialData} />
                ))}
            </div>
        </div>
    );
}
