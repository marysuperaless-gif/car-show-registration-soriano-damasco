import { BadgeCheck, Banknote, ClipboardList, CircleDollarSign, ScanLine } from 'lucide-react'
import KpiCard from './KpiCard.jsx'

const peso = (amount) => `₱${amount.toLocaleString('en-PH')}`
export default function KpiCards({ summary }) {
  const cards = [
    ['Total Registrations',summary.totalRegistrations,'All participant entries',ClipboardList,'blue'],
    ['Total Payments',peso(summary.totalPayments),'Collected to date',Banknote,'green'],
    ['Uncollected Payments',peso(summary.uncollectedPayments),'Outstanding balance',CircleDollarSign,'amber'],
    ['Confirmed',summary.confirmed,'Ready for the event',BadgeCheck,'violet'],
    ['Checked In',summary.checkedIn,'Arrived at the venue',ScanLine,'teal'],
  ]
  return <section className="kpi-grid grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5" aria-label="Registration summary">{cards.map(([label,value,detail,icon,tone])=><KpiCard key={label} {...{label,value,detail,icon,tone}} />)}</section>
}
