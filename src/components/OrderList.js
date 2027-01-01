import { formatKsh } from "@/lib/format";

const STATUS = {
  Completed: "bg-green-100 text-green-800",
  Cancelled: "bg-red-100 text-red-800",
  Processing: "bg-blue-100 text-blue-800",
};

export const statusClass = (status) => STATUS[status] || "bg-amber-100 text-amber-800";

export default function OrderList({ orders }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {orders.map((order) => (
        <li key={order.id} className="card p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-bold text-ink">Order #{order.id}</h3>
              <p className="text-sm text-muted">
                {new Date(order.created_at).toLocaleDateString("en-KE", { dateStyle: "medium" })}
              </p>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass(order.status)}`}>
              {order.status}
            </span>
          </div>
          <dl className="mt-4 space-y-1.5 border-t border-line pt-4 text-sm">
            <Row term="Total" detail={formatKsh(order.total_price)} />
            <Row term="Payment" detail={order.payment_status} />
            {order.mpesa_receipt_number && <Row term="M-Pesa receipt" detail={order.mpesa_receipt_number} />}
          </dl>
        </li>
      ))}
    </ul>
  );
}

function Row({ term, detail }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted">{term}</dt>
      <dd className="text-right font-semibold break-all text-ink">{detail}</dd>
    </div>
  );
}
