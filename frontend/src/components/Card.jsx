export default function Card({ title, children }) {
    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            {title ? <h2 className="mb-4 text-xl font-bold">{title}</h2> : null}
            {children}
        </div>
    );
}
