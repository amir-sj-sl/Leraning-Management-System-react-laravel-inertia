/* import HeroImageByJuliaMCameron from './../../../../public/images/HeroImageByJuliaMCameron.jpg';  */
export default function Hero() {
    return (
        <section className="h-[calc(100vh-6rem))] sm:h-[calc(100dvh-3.5rem)]">
            {/* <div className="py-5">
                <img
                    src={HeroImageByJuliaMCameron}
                    alt="Welcome To Our Online Learning Platform"
                    className="mx-auto h-3/5 max-w-4/5"
                />
            </div> */}

            {/* <div className="h-full bg-primary bg-[url(/images/HeroImageByJuliaMCameron.jpg)] bg-cover bg-bottom px-16 text-center bg-blend-luminosity"> */}
            <div className="h-full bg-[url(/images/HeroImageByJuliaMCameron.jpg)] bg-cover bg-bottom text-center">
                <div className="flex h-full w-full flex-col bg-gradient-to-b from-primary from-5%">
                    <div>
                        <h1 className="mx-4 mt-16 mb-6 inline-block rounded-sm bg-secondary p-2 text-2xl font-semibold text-accent sm:text-4xl">
                            <span className="text-primary">Unlock</span> Your
                            Ultimate Potential
                        </h1>
                        <h3 className="mx-8 mb-12 text-xl text-accent sm:text-2xl">
                            Learn from Experts and Enhance Your Skills.
                        </h3>
                    </div>

                    <div className="mx-auto mt-auto mb-20 flex flex-col sm:flex-row">
                        <a
                            href="/"
                            className="m-2 inline-block rounded-sm bg-primary px-3 py-1.5 text-xl text-secondary hover:bg-primary-hover hover:text-secondary-hover active:bg-primary-active active:text-secondary-active sm:text-base"
                        >
                            Explore Courses
                        </a>
                        <a
                            href="/"
                            className="m-2 inline-block rounded-sm bg-secondary px-3 py-1.5 text-xl text-text-color hover:bg-secondary-hover hover:text-text-color-hover active:bg-secondary-active active:text-text-color-active sm:text-base"
                        >
                            Join Us
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
