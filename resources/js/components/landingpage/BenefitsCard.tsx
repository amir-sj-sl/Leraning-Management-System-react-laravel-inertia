export default function BenefitsCard({ benefitItem }) {
    return (
        <div className="max-h-90 max-w-150 rounded-lg bg-secondary px-8 py-16 text-text-color">
            <p className="mb-8 justify-self-end text-6xl font-black text-text-color">
                {benefitItem.number}
            </p>
            <h4 className="mb-6 text-lg font-black text-text-color">
                {benefitItem.title}
            </h4>
            <p>{benefitItem.description}</p>
        </div>
    );
}
