import { Bell,CalendarDays,CarFront,ChevronDown,CircleHelp } from 'lucide-react'
import './App.css'
import RegistrationsPage from './pages/RegistrationsPage.jsx'

export default function App() {
 return <div className="app-frame">
  <header className="topbar"><a className="brand" href="#home" aria-label="AutoVista Events"><span className="brand-mark"><CarFront size={22}/></span><span><strong>AutoVista</strong><small>EVENTS</small></span></a><span className="topbar-divider"/><div className="event-context"><strong>Car Show 2027</strong><span><CalendarDays size={14}/> Sorsogon City Coliseum</span></div><div className="topbar-actions"><button aria-label="Help"><CircleHelp size={19}/></button><button className="notice-button" aria-label="Notifications"><Bell size={19}/><i/></button><div className="profile"><span className="avatar">AD</span><span><strong>Admin</strong><small>Administrator</small></span><ChevronDown size={16}/></div></div></header>
  <div className="event-banner"><span className="banner-icon"><CalendarDays size={17}/></span><span><strong>Car Show 2027</strong><small>March 14–15, 2027 <b>•</b> Sorsogon City Coliseum</small></span><span className="event-status"><i/> Event upcoming</span></div>
  <RegistrationsPage/><footer className="site-footer"><span>© 2027 AutoVista Events</span><span>Car Show 2027 <b>•</b> Sorsogon City</span></footer>
 </div>
}
