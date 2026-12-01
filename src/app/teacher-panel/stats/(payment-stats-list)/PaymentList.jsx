import PaymentCard from "./PaymentCard";

export default function PaymentList({ payments }) {
  const sorted = [...payments].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 font-bold text-gray-900">لیست تراکنش‌ها</h2>
      <div className="h-[500px] space-y-3 overflow-y-auto">
        {sorted.map((p) => (
          <PaymentCard key={p.id} payment={p} />
        ))}
      </div>
    </div>
  );
}
