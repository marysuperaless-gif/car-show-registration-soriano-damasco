export default function KpiCard({ label, value, detail, icon: Icon, tone }) {
  return <article className="kpi-card"><span className={`kpi-icon ${tone}`}><Icon size={19} /></span><p className="kpi-label">{label}</p><strong className="kpi-value">{value}</strong><span className="kpi-detail">{detail}</span></article>
}
