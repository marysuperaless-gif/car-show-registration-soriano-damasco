const label = { CheckedIn: 'Checked in' }
export default function StatusBadge({ status }) { return <span className={`badge status-${status.toLowerCase()}`}><i />{label[status] || status}</span> }
