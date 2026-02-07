export default function Message({ type, text }) {
    if (!text) return null;

    const base =
        "mt-4 rounded-xl border px-4 py-3 text-sm font-medium";
    const styles =
        type === "error"
            ? "border-red-200 bg-red-50 text-red-700"
            : "border-emerald-200 bg-emerald-50 text-emerald-700";

    return <div className={`${base} ${styles}`}>{text}</div>;
}
