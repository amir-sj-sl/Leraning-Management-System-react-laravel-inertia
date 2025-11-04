import BenefitsCard from './BenefitsCard';

export default function Benefits() {
    const benefitsList = [
        {
            number: 1,
            title: 'Learn at Your Own Pace',
            description:
                'Access all courses 24/7 and fit learning seamlessly into your busy life.',
            bgName: 'BenefitsCardBg1ByWesHicks.jpg',
        },
        {
            number: 2,
            title: 'Interactive and Engaging Learning',
            description:
                'Move beyond boring lectures with quizzes, projects, and interactive elements that make knowledge stick.',
            bgName: 'BenefitsCardBg2EricProuzet.jpg',
        },
        {
            number: 3,
            title: 'Track Your Progress and Goals.',
            description:
                'Get a clear view of your achievements with personalized dashboards and certificates of completion.',
            bgName: 'BenefitsCardBg3.jpg',
        },
        {
            number: 4,
            title: 'Join a Supportive Community',
            description:
                'Connect with peers and mentors in dedicated forums to network, share ideas, and get help.',
            bgName: 'BenefitsCardBg4PriscillaDuBreez.jpg',
        },
        {
            number: 5,
            title: 'Learn Anywhere, on Any Device',
            description:
                'Continue your education on the go with a platform that works perfectly on your desktop, tablet, or phone.',
            bgName: 'BenefitsCardBg5KarolaG.jpg',
        },
        {
            number: 6,
            title: 'Expert-Led, Industry-Relevant Content.',
            description:
                "Gain practical skills from leading professionals, ensuring you learn what matters most in today's market.",
            bgName: 'BenefitsCardBg6VanessaLoring.jpg',
        },
    ];

    return (
        <div>
            <h1 className="pb-3 text-2xl text-secondary sm:text-4xl">
                Benefits
            </h1>
            <p className="pb-8 text-secondary">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga
                dolorum laudantium blanditiis dicta laborum nihil, in aliquam
                nemo assumenda numquam non quas corporis consequuntur, veniam,
                tenetur quibusdam reiciendis modi mollitia?
            </p>
            <div className="grid h-full w-full grid-cols-1 justify-stretch justify-items-center gap-12 md:grid-cols-2 md:grid-rows-3 xl:grid-cols-3 xl:grid-rows-2">
                {benefitsList.map((benefitItem) => (
                    <BenefitsCard benefitItem={benefitItem} />
                ))}
            </div>
        </div>
    );
}
