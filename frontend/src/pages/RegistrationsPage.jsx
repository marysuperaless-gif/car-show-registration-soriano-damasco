import { useCallback,useEffect,useMemo,useState } from 'react'
import { API_BASE_URL,getRegistrations,getSummary,USING_SAMPLE_DATA } from '../api/registrationsApi.js'
import useDebounce from '../hooks/useDebounce.js'
import KpiCards from '../components/KpiCards.jsx'
import Pagination from '../components/Pagination.jsx'
import RegistrationFilters from '../components/RegistrationFilters.jsx'
import RegistrationTable from '../components/RegistrationTable.jsx'

export default function RegistrationsPage() {
 const [summary,setSummary]=useState(null),[items,setItems]=useState([]),[total,setTotal]=useState(0)
 const [search,setSearch]=useState(''),[type,setType]=useState('all'),[status,setStatus]=useState('all')
 const [page,setPage]=useState(1),[pageSize,setPageSize]=useState(10),[loading,setLoading]=useState(true),[error,setError]=useState(false),[apiConnected,setApiConnected]=useState(false)
 const debouncedSearch=useDebounce(search,400)
 const params=useMemo(()=>({search:debouncedSearch,type,status,page,pageSize}),[debouncedSearch,type,status,page,pageSize])
 const load=useCallback(async()=>{setLoading(true);setError(false);try{const [s,r]=await Promise.all([getSummary(),getRegistrations(params)]);setSummary(s);setItems(r.items);setTotal(r.total);setApiConnected(!USING_SAMPLE_DATA)}catch{setError(true);setApiConnected(false)}finally{setLoading(false)}},[params])
 useEffect(()=>{
  let current=true
  Promise.all([getSummary(),getRegistrations(params)]).then(([s,r])=>{if(!current)return;setSummary(s);setItems(r.items);setTotal(r.total);setError(false);setApiConnected(!USING_SAMPLE_DATA)}).catch(()=>{if(current){setError(true);setApiConnected(false)}}).finally(()=>{if(current)setLoading(false)})
  return ()=>{current=false}
 },[params])
 const clear=()=>{setSearch('');setType('all');setStatus('all');setPage(1)}
 return <main className="dashboard-shell">
  <div className="page-heading"><div><p className="eyebrow">EVENT MANAGEMENT</p><h1>Registrations</h1><p className="page-description">Review participants and manage Car Show 2027 entries.</p></div><span className="event-date">March 14–15, 2027</span></div>
  {summary?<KpiCards summary={summary}/>:error?<div className="kpi-unavailable">Summary unavailable <button onClick={load}>Retry</button></div>:<div className="kpi-loading"><span className="spinner"/> Loading summary…</div>}
  <section className="registrations-panel"><div className="panel-heading"><div><h2>All registrations</h2><p>View and manage event participants</p></div><span className="record-count">{total} records</span></div>
   <RegistrationFilters {...{search,type,status}} onSearch={v=>{setSearch(v);setPage(1)}} onType={v=>{setType(v);setPage(1)}} onStatus={v=>{setStatus(v);setPage(1)}} onClear={clear}/>
   {error?<div className="state-box"><span className="state-alert">!</span><h3>Couldn’t load registrations</h3><p>We could not load registration data. Please try again.</p><button className="retry-button" onClick={load}>Try again</button></div>:loading&&items.length===0?<div className="state-box"><span className="spinner"/><h3>Loading registrations</h3><p>Getting participant details…</p></div>:<><RegistrationTable registrations={items} loading={loading}/><Pagination {...{page,pageSize,total}} onPageChange={setPage} onPageSizeChange={v=>{setPageSize(v);setPage(1)}}/></>}
  </section>
  <p className="data-note">{USING_SAMPLE_DATA?'Showing sample registration data':apiConnected?`API Connected · ${API_BASE_URL}`:'Connecting to registration API…'}</p>
 </main>
}
