export default function BenefitsCard({ benefitItem }) {
    return (
        <div
            className="max-h-90 max-w-150 rounded-lg bg-cover"
            style={{ backgroundImage: `url(/images/${benefitItem.bgName})` }}
        >
            <div className="h-full w-full rounded-lg bg-secondary/85 px-8 py-16 text-primary transition duration-500 ease-in hover:bg-secondary/70">
                <p className="mb-8 justify-self-end text-6xl font-black">
                    {benefitItem.number}
                </p>
                <h4 className="mb-6 text-lg font-black">{benefitItem.title}</h4>
                <p>{benefitItem.description}</p>
            </div>
        </div>
    );
}
