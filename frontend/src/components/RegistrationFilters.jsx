import { Search, X } from 'lucide-react'
export default function RegistrationFilters({ search,type,status,onSearch,onType,onStatus,onClear }) {
 const filtered=Boolean(search||type!=='all'||status!=='all')
 return <div className="filters">
  <label className="search-box"><Search size={18}/><span className="sr-only">Search participant name</span><input value={search} onChange={e=>onSearch(e.target.value)} placeholder="Search participant name…"/>{search&&<button aria-label="Clear search" onClick={()=>onSearch('')}><X size={15}/></button>}</label>
  <label className="filter-select"><span>Type</span><select value={type} onChange={e=>onType(e.target.value)}><option value="all">All types</option><option>Exhibitor</option><option>Competitor</option><option>VIP</option></select></label>
  <label className="filter-select"><span>Status</span><select value={status} onChange={e=>onStatus(e.target.value)}><option value="all">All statuses</option><option>Pending</option><option>Confirmed</option><option>CheckedIn</option><option>Cancelled</option></select></label>
  <button className="clear-button" disabled={!filtered} onClick={onClear}>Clear filters</button>
 </div>
}
