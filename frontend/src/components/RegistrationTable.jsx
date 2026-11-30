import { CarFront } from 'lucide-react'
import PaymentBadge from './PaymentBadge.jsx'
import StatusBadge from './StatusBadge.jsx'
const dateFormat=new Intl.DateTimeFormat('en-PH',{day:'2-digit',month:'short',year:'numeric'})
const peso=(value)=>`₱${value.toLocaleString('en-PH')}`
export default function RegistrationTable({ registrations,loading }) {
 return <div className="table-scroll"><table><thead><tr><th>Reg. No.</th><th>Date</th><th>Participant</th><th>Car</th><th>Type</th><th>Status</th><th>Fee / Paid</th><th>Payment</th></tr></thead><tbody>
  {registrations.map(r=><tr key={r.id}><td className="reg-no">{r.registrationNumber}</td><td className="date-cell">{dateFormat.format(new Date(`${r.registrationDate}T00:00:00`))}</td><td><strong>{r.participantName}</strong><small>{r.email}</small><small>{r.contactNumber}</small></td><td><span className="car-name"><CarFront size={16}/>{r.carMakeModel}</span><small className="plate">{r.plateNumber}</small></td><td><span className={`type-label type-${r.registrationType.toLowerCase()}`}>{r.registrationType}</span></td><td><StatusBadge status={r.status}/></td><td><strong>{peso(r.registrationFee)}</strong><small>Paid {peso(r.amountPaid)}</small></td><td><PaymentBadge status={r.paymentStatus}/></td></tr>)}
  {!loading&&!registrations.length&&<tr><td colSpan="8" className="empty-row">No registrations match these filters.</td></tr>}
 </tbody></table></div>
}
