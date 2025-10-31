export default function TestiomonialsCard({ testiomonialData }) {
    return (
        <div className="border-2 bg-secondary p-6">
            <p className="text-text-color">{testiomonialData.text}</p>
            <span className="block text-right text-accent">
                {testiomonialData.author}
            </span>
        </div>
    );
}
