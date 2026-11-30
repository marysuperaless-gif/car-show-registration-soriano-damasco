export default function PaymentBadge({ status }) { return <span className={`badge payment-${status.toLowerCase()}`}><i />{status}</span> }
