import { useEffect, useState, type FormEvent } from 'react'
import { BrowserRouter, NavLink, Navigate, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import {
  ChevronLeft, ChevronRight, Home, LogOut, Menu as MenuIcon,
  Settings, Users, Search, Columns3, CheckSquare, Images, SlidersHorizontal,
  MessageCircle, PanelTop, Link as LinkIcon, Code2, Frame, LayoutList,
} from 'lucide-react'

type Employee = {
  id?: number
  first_name: string
  last_name: string
  email: string
  mobile: string
  dob: string
  gender: string
  address: string
  country: string
  city: string
  other_city: string
  skills: string
}

const emptyEmployee: Employee = {
  first_name: '', last_name: '', email: '', mobile: '', dob: '', gender: 'Male',
  address: '', country: '', city: '', other_city: '', skills: '',
}

function AppShell({ children }: { children: React.ReactNode }) {
  const [moreOpen, setMoreOpen] = useState(true)
  const [employeeOpen, setEmployeeOpen] = useState(true)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const moreRoutes = ['/Tabs', '/Menu', '/Autocomplete', '/Collapsible', '/Images', '/Slider', '/Tooltip', '/Popup', '/Links', '/CssProperty', '/IFrame']
  const moreActive = moreRoutes.some(r => location.pathname.startsWith(r))
  useEffect(() => { if (moreActive) setMoreOpen(true) }, [location.pathname])

  return (
    <div className="app">
      <header className="topbar">
        <button className="mobile-menu" aria-label="Open navigation" onClick={() => setMobileOpen(v => !v)}><MenuIcon /></button>
        <NavLink className="brand" to="/">Magnus</NavLink>
        <button className="logout" onClick={() => { localStorage.removeItem('magnus-user'); navigate('/login') }}>
          <LogOut size={17} /> <span>Logout</span>
        </button>
      </header>
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
        <div className="user-panel">
          <div className="avatar"><Users /></div>
          <div><strong>{JSON.parse(localStorage.getItem('magnus-user') || '{}').name || 'Guest User'}</strong><span><Settings size={13} /> User</span></div>
        </div>
        <nav>
          <NavLink to="/" end><Home size={18} /> <span>Home</span></NavLink>
          <button className="nav-group" onClick={() => setEmployeeOpen(v => !v)}><span><Users size={18} /> Employee</span>{employeeOpen ? <ChevronLeft size={15} /> : <ChevronRight size={15} />}</button>
          {employeeOpen && <div className="subnav">
            <NavLink to="/Employee/Create"><span className="chevron">⌁</span> Create</NavLink>
            <NavLink to="/Employee/Search"><Search size={15} /> Search</NavLink>
          </div>}
          <button className="nav-group" onClick={() => setMoreOpen(v => !v)}><span><Columns3 size={18} /> More</span>{moreOpen ? <ChevronLeft size={15} /> : <ChevronRight size={15} />}</button>
          {moreOpen && <div className="subnav more-subnav">
            <NavLink to="/Tabs"><LayoutList size={15} /> Multiple Tabs</NavLink>
            <NavLink to="/Menu"><MenuIcon size={15} /> Menu</NavLink>
            <NavLink to="/Autocomplete"><CheckSquare size={15} /> Autocomplete</NavLink>
            <NavLink to="/Collapsible"><PanelTop size={15} /> Collapsible Content</NavLink>
            <NavLink to="/Images"><Images size={15} /> Images</NavLink>
            <NavLink to="/Slider"><SlidersHorizontal size={15} /> Slider</NavLink>
            <NavLink to="/Tooltip"><MessageCircle size={15} /> Tooltips</NavLink>
            <NavLink to="/Popup"><PanelTop size={15} /> Popups</NavLink>
            <NavLink to="/Links"><LinkIcon size={15} /> Links</NavLink>
            <NavLink to="/CssProperty"><Code2 size={15} /> CSS Properties</NavLink>
            <NavLink to="/IFrame"><Frame size={15} /> iFrames</NavLink>
          </div>}
          <button className="nav-group" onClick={() => setSettingsOpen(v => !v)}><span><Settings size={18} /> Settings</span>{settingsOpen ? <ChevronLeft size={15} /> : <ChevronRight size={15} />}</button>
        </nav>
      </aside>
      <main className="content">{children}</main>
    </div>
  )
}

function Breadcrumb({ trail }: { trail: [string, string][] }) {
  return <div className="breadcrumbs"><Home size={15} /><span>{trail.map((x, i) => <span key={i}>{i > 0 && ' › '}<NavLink to={x[1]}>{x[0]}</NavLink></span>)}</span></div>
}

function LoginPage() {
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  async function submit(e: FormEvent) {
    e.preventDefault()
    setError('')
    try {
      const res = await fetch('http://localhost:3001/api/login', {
        method: 'POST', headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ identifier, password }),
      })
      if (!res.ok) throw new Error('Invalid email or password')
      const user = await res.json()
      localStorage.setItem('magnus-user', JSON.stringify(user))
      navigate('/')
    } catch (err) { setError((err as Error).message) }
  }
  return <div className="login-page">
    <div className="login-banner">JALA Academy offers Job Guaranteed Programs for Freshers to 12 years’ experience on Full Stack Development / Automation Testing / Dev-Ops / QA/ SDET/Cyber Security / RPA / Cloud Technologies. Training would be completely on live Project scenarios Read our website JALA Academy for more details : https://jalaacademy.com/</div>
    <div className="login-card">
      <h2>JALA Academy</h2>
      <p>Use the below details to login</p>
      <div>Email : training@jalaacademy.com<br />Password : jobprogram</div>
      <div className="highlight">Learn everything on Real-Time Scenarios. FREE for all.</div>
      <fieldset><legend>Sign in</legend>
        <form onSubmit={submit}>
          {error && <div className="form-error">{error}</div>}
          <input placeholder="Email or Mobile No" value={identifier} onChange={e => setIdentifier(e.target.value)} />
          <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
          <div className="login-actions"><label><input type="checkbox" /> Remember Me</label><button type="submit">Sign in</button></div>
          <div className="or">- OR -</div>
          <button type="button" className="forgot">Forgot Password</button>
          <button type="button" className="admin" onClick={() => { setIdentifier('admin'); setPassword('jobprogram') }}>Admin Login</button>
        </form>
      </fieldset>
    </div>
  </div>
}

function Protected({ children }: { children: React.ReactNode }) {
  return localStorage.getItem('magnus-user') ? <AppShell>{children}</AppShell> : <Navigate to="/login" replace />
}

function PageTitle({ title, trail }: { title: string; trail: [string,string][] }) {
  return <div className="page-header"><h1>{title}</h1><Breadcrumb trail={trail}/></div>
}

function HomePage() {
  return <><PageTitle title="" trail={[['Home','/']]} />
    <div className="dashboard">
      <h2>Welcome to JALA Academy</h2>
      <p className="subtitle">The world's best up-skilling academy</p>
      <div className="dashboard-copy">
        <p><strong>Do you want to learn Selenium/cucumber Automation completely with Practical Scenarios in 7 Days? Use this website to find all the scenarios at one place.</strong></p>
        <p>To understand or test RESTful APIs, use the JALA Academy FREE live APIs. Search on Google with the keyword "JALA Academy Postman APIs"</p>
      </div>
      <div className="info-box">You learn Everything by doing projects if you are very serious to get a software job in 90 days <a href="https://jalatechnologies.com">http://jalatechnologies.com</a><br/>Don't forget to read our website JALA Academy completely to know more opportunities</div>
      <div className="success-box">If you are a working professional, Up-skill with JALA Academy Job Guarantee Programs to keep your Job secure for 10 Years</div>
    </div>
  </>
}

function EmployeeCreate({ edit }: { edit?: Employee }) {
  const [employee, setEmployee] = useState<Employee>(edit || emptyEmployee)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  function set(key: keyof Employee, value: string) { setEmployee(v => ({...v,[key]:value})) }
  async function save(e: FormEvent) {
    e.preventDefault()
    setError('')
    if (!employee.first_name || !employee.last_name || !employee.email) {
      setError('First name, last name and email are required'); return
    }
    const method = employee.id ? 'PUT' : 'POST'
    const url = employee.id ? `http://localhost:3001/api/employees/${employee.id}` : 'http://localhost:3001/api/employees'
    const res = await fetch(url, { method, headers:{'Content-Type':'application/json'}, body:JSON.stringify(employee) })
    if (!res.ok) { setError('Unable to save employee'); return }
    navigate('/Employee/Search')
  }
  return <>
    <PageTitle title="Employee" trail={[['Home','/'],['Employee','/Employee/Search'],['Create','/Employee/Create']]}/>
    <form className="employee-form" onSubmit={save}>
      <div className="form-heading">Employee Details</div>
      {error && <div className="form-error">{error}</div>}
      <div className="form-grid">
        <label>First Name<input value={employee.first_name} onChange={e => set('first_name',e.target.value)} placeholder="First Name"/></label>
        <label>Last Name<input value={employee.last_name} onChange={e => set('last_name',e.target.value)} placeholder="Last Name"/></label>
        <label>Email<input type="email" value={employee.email} onChange={e => set('email',e.target.value)} placeholder="Email Id"/></label>
        <label>Mobile Number<input value={employee.mobile} onChange={e => set('mobile',e.target.value)} placeholder="Mobile No"/></label>
        <label>Date Of Birth<input type="date" value={employee.dob} onChange={e => set('dob',e.target.value)}/></label>
        <div className="radio-label">Gender: <label><input type="radio" checked={employee.gender==='Male'} onChange={() => set('gender','Male')}/> Male</label> <label><input type="radio" checked={employee.gender==='Female'} onChange={() => set('gender','Female')}/> Female</label></div>
        <label className="address">Address<textarea value={employee.address} onChange={e => set('address',e.target.value)} placeholder="Address"/></label>
        <label>Country<select value={employee.country} onChange={e => set('country',e.target.value)}><option value="">--Select Country--</option><option>India</option><option>USA</option><option>UK</option></select></label>
        <label>City<select value={employee.city} onChange={e => {set('city',e.target.value);if(e.target.value!=='Other')set('other_city','')}}><option value="">--Select City--</option><option>Delhi</option><option>Vijayanagar</option><option>Hyderabad</option><option>Other</option></select></label>
        <label>Other City<input value={employee.other_city === '1' ? '' : employee.other_city} onChange={e => {set('other_city',e.target.value);if(e.target.value)set('city','Other')}} placeholder="Enter another city"/></label>
        <fieldset className="skills"><legend>Skills</legend>
          {['AWS','QA-Automation','DevOps','Full Stack Developer','Middleware','WebServices'].map(skill =>
            <label key={skill}><input type="checkbox" checked={(employee.skills || '').split(',').includes(skill)} onChange={e => {
              const skills=(employee.skills||'').split(',').filter(Boolean)
              set('skills', e.target.checked ? [...skills,skill].join(',') : skills.filter(s=>s!==skill).join(','))
            }}/> {skill}</label>)}
        </fieldset>
      </div>
      <div className="form-actions"><button type="submit" className="save">Save</button><button type="button" className="cancel" onClick={() => navigate('/Employee/Search')}>Cancel</button></div>
    </form>
  </>
}

function EmployeeSearch() {
  const [employees,setEmployees]=useState<Employee[]>([])
  const [name,setName]=useState('')
  const [mobile,setMobile]=useState('')
  const navigate=useNavigate()
  async function load() {
    const params=new URLSearchParams()
    if(name) params.set('name',name)
    if(mobile) params.set('mobile',mobile)
    const res=await fetch(`http://localhost:3001/api/employees?${params}`)
    setEmployees(await res.json())
  }
  useEffect(()=>{load()},[])
  async function remove(id?:number) {
    if(!id || !window.confirm('Delete this employee?')) return
    await fetch(`http://localhost:3001/api/employees/${id}`,{method:'DELETE'})
    load()
  }
  return <>
    <PageTitle title="Employee" trail={[['Home','/'],['Employee','/Employee/Search'],['Search','/Employee/Search']]}/>
    <section className="employee-search">
      <div className="form-heading">Search Employee<button onClick={()=>navigate('/Employee/Create')}>Add Employee</button></div>
      <div className="search-form"><label>Name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Employee Name"/></label><label>Mobile No<input value={mobile} onChange={e=>setMobile(e.target.value)} placeholder="Mobile No"/></label><button onClick={load}>Search</button><button className="clear" onClick={()=>{setName('');setMobile('');}}>Clear</button></div>
      <div className="table-wrap"><table><thead><tr><th>First Name ↕</th><th>Last Name ↕</th><th>Mobile No ↕</th><th>Email Id ↕</th><th>Gender</th><th>Birth Date ↕</th><th>Country ↕</th><th>City ↕</th><th>Action</th></tr></thead>
      <tbody>{employees.map(e=><tr key={e.id}><td>{e.first_name}</td><td>{e.last_name}</td><td>{e.mobile}</td><td>{e.email}</td><td>{e.gender==='Female'?'♀':'♂'}</td><td>{e.dob ? new Date(e.dob).toLocaleDateString('en-GB') : ''}</td><td>{e.country}</td><td>{e.city === 'Other' ? e.other_city || 'Other' : e.city}</td><td><button className="edit" onClick={()=>navigate('/Employee/Edit/'+e.id,{state:e})}>Edit</button><button className="delete" onClick={()=>remove(e.id)}>Delete</button></td></tr>)}</tbody></table></div>
    </section>
  </>
}

import { useRef } from 'react'

function TabsPage() {
  const [tab,setTab]=useState(0)
  const tabs=[
    {title:'Plan to Succeed',content:'Congratulations, You are in the best place to learn the technologies for JOB. Please strictly follow the plan for the first 45 days to see the unbelievable results.', extra:'You must UNLEARN to LEARN new things every day as technologies are changing faster than ever and Because the old rules will no longer apply...and so your old knowledge is. It’s time for us to think beyond.\nIt’s not just learning technologies, Also You learn how to use your knowledge and experience to get a job in less than 100 days.'},
    {title:'UnLearning',content:'Unlearning is the process of realizing that something which we learned earlier is incorrect, ineffective, or obsolete, admitting it and deciding to erase such bad conditioning and misconceptions from our mind for good.',extra:'Unfortunately, we are controlled by myths which do not allow us to open our eyes to reality'},
    {title:'Ways of Unlearning',content:'The first step towards becoming “unlearned” is not just to have a thirst for knowledge but to question our knowledge. Discussing our knowledge with those who are competent in a particular field, being challenged constantly, and being ready to be proved wrong will help us understand whether what we have learned is still relevant or obsolete.',extra:'The next important step is to take steps to develop creative and critical thinking.'},
  ]
  return <><PageTitle title="Tabs" trail={[['Home','/'],['More','/Tabs'],['Tabs','/Tabs']]}/>
    <div className="tabs-box"><div className="tab-buttons">{tabs.map((t,i)=><button className={tab===i?'active':''} onClick={()=>setTab(i)} key={t.title}>{t.title}</button>)}</div><div className="tab-content">{tabs[tab].content}{tabs[tab].extra&&<><p>{tabs[tab].extra}</p><div className="two-lines"><span/><span/></div></>}</div></div>
  </>
}

function MenuPage() {
  const [sub,setSub]=useState(false)
  const [selected,setSelected]=useState('')
  const [openMenu,setOpenMenu]=useState('')
  const menuItems=[
    {label:'Testing',children:['Selenium','Manual Testing','DB Testing','Unit Testing']},
    {label:'JAVA',children:['Adv Java','Core Java','Spring','Hibernate']},
    {label:'.Net',children:['C#','ASP.NET','ADO.NET','MVC']},
    {label:'Database',children:['SQL','My Sql','Oracle','H2']},
  ]
  function changeMenuMode(isSubmenu:boolean) {
    setSub(isSubmenu)
    setSelected('')
    setOpenMenu('')
  }
  return <><PageTitle title="Menu" trail={[['Home','/'],['More','/Menu'],['Menu','/Menu']]}/>
    <div className="tabs-box"><div className="tab-buttons"><button className={!sub?'active':''} onClick={()=>changeMenuMode(false)}>Single Menus</button><button className={sub?'active':''} onClick={()=>changeMenuMode(true)}>Sub Menus</button></div>
    <div className={`menu-state${sub?' has-submenus':''}`}>
      <div className="vertical-menu">{menuItems.map(item=><button key={item.label} onClick={()=>sub? (setOpenMenu(item.label),setSelected('')):setSelected(item.label)}>{item.label}</button>)}</div>
      {sub ? <div className={`submenu-area${selected?' has-selection':''}`}>
        {selected&&<span className="menu-selection">You Have Selected {selected} Menu Option.</span>}
        {openMenu&&<div className="vertical-submenu">{menuItems.find(item=>item.label===openMenu)?.children.map(item=><button className={selected===item?'selected':''} key={item} onClick={()=>setSelected(item)}>{item}</button>)}</div>}
      </div> : selected&&<span className="menu-selection">You Have Selected {selected} Menu Option.</span>}
    </div></div>
  </>
}

function AutocompletePage() {
  const [mode,setMode]=useState<'single'|'multiple'>('multiple')
  const [text,setText]=useState('')
  const choices=['Java','Javascript','Python','Ruby','C#','PHP','Go','TypeScript']
  return <><PageTitle title="Autocomplete" trail={[['Home','/'],['More','/Autocomplete'],['Autocomplete','/Autocomplete']]}/>
    <div className="tabs-box"><div className="tab-buttons"><button className={mode==='single'?'active':''} onClick={()=>setMode('single')}>Single Values</button><button className={mode==='multiple'?'active':''} onClick={()=>setMode('multiple')}>Multiple Values</button></div>
    <div className="autocomplete-body"><label>Tags :<input value={text} onChange={e=>setText(e.target.value)} list="tags"/></label><datalist id="tags">{choices.map(c=><option value={c} key={c}/>)}</datalist></div></div>
  </>
}

function CollapsiblePage() {
  const [mode,setMode]=useState<'single'|'multiple'>('multiple')
  const [open,setOpen]=useState<Set<number>>(new Set([1]))
  const sections=[
    ['Know your goals and Prioritize Wisely','What are your priorities for the day? Make a list of your priorities and plan your day. The tasks of the day must be outlined with the most important and urgent ones on top.\nLikewise, determine your short-term and long-term goals and evaluate your progress frequently.'],
    ['Be focused and Eliminate Distractions','Are you really present physically and mentally. Try to block out all distractions so that you have'],
    ['Chose the right mentor to Succeed in career','There is a big difference between a mentor and a coach\nMentoring is a long-term process based on mutual trust and respect. Coaching, on the other hand, is for a short period of time.\nThe topmost priority of a mentor is to help develop skills that are not just relevant for the mentees in their present job, but also for the future.'],
  ] as [string,string][]
  function toggle(i:number){
    setOpen(old=>{
      if(mode==='single') return old.has(i) ? new Set() : new Set([i])
      const next=new Set(old)
      if(next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })
  }
  return <><PageTitle title="Collapsible Content" trail={[['Home','/'],['More','/Collapsible'],['Collapsible','/Collapsible']]}/>
    <div className="tabs-box"><div className="tab-buttons"><button className={mode==='single'?'active':''} onClick={()=>{setMode('single');setOpen(new Set())}}>Single Collapse</button><button className={mode==='multiple'?'active':''} onClick={()=>setMode('multiple')}>Multiple Collapse</button></div>
    <div className="accordions">{sections.map((s,i)=>{
      const isOpen=open.has(i)
      const panelId=`accordion-panel-${i}`
      return <div key={s[0]}><button aria-expanded={isOpen} aria-controls={panelId} onClick={()=>toggle(i)}>{s[0]}<span>{isOpen?'−':'+'}</span></button><div id={panelId} className={`accordion-panel${isOpen?' open':''}`} aria-hidden={!isOpen}><div className="accordion-panel-inner"><div className="accordion-body">{s[1].split('\n').map((line,j)=><p key={j}>{line}</p>)}</div></div></div></div>
    })}</div></div>
  </>
}

function ImagesPage() {
  const [file,setFile]=useState('')
  const [name,setName]=useState('')
  const [images,setImages]=useState(['image.png','SAMPLE IMAGE.png','api participation.jpg'])
  return <><PageTitle title="Uploading/Downloading Image" trail={[['Home','/'],['More','/Images'],['Uploading/Downloading Image','/Images']]}/>
    <div className="image-controls"><label>Select File :<input type="file" onChange={e=>setFile(e.target.files?.[0]?.name||'')}/></label><label>File Name :<input value={name} onChange={e=>setName(e.target.value)} placeholder="File Name"/></label><button onClick={()=>{if(file||name)setImages(v=>[...v,name||file])}}>Upload</button></div>
    <h3>List Of Images :</h3><div className="image-grid">{images.map((img,i)=><div className="image-card" key={i}><div className="image-card-head"><span>{img}</span><button onClick={()=>setImages(v=>v.filter((_,j)=>j!==i))}>×</button></div><div className="broken-image">broken<br/><span>{img}</span></div></div>)}</div>
  </>
}

function SliderPage() {
  const [value,setValue]=useState(3)
  const progress=(value-1)/19*100
  return <><PageTitle title="Slider" trail={[['Home','/'],['More','/Slider'],['Slider','/Slider']]}/>
    <div className="slider-box"><div className="tabs-box"><div className="tab-buttons"><button className="active">Slider</button></div><div className="slider-body"><input type="range" min="1" max="20" value={value} style={{backgroundSize:`${progress}% 100%, 100% 100%`}} onChange={e=>setValue(+e.target.value)}/><p>Current Slider Value: {value}</p></div></div></div>
  </>
}

function TooltipPage() {
  const [clicked,setClicked]=useState(false)
  return <><PageTitle title="Tooltip" trail={[['Home','/'],['More','/Tooltip'],['Tooltip','/Tooltip']]}/>
    <div className="tabs-box"><div className="tab-buttons"><button className="active">Tooltips</button></div><div className="tooltip-body"><button className={`tooltip-button${clicked?' clicked':''}`} onClick={()=>setClicked(true)}>Check the Tooltip Before You Click.<span className="tooltip-text">{clicked?'Thank you for being here!':"Haven't clicked the button yet."}</span></button></div></div>
  </>
}

function PopupPage() {
  const popupRef=useRef<Window|null>(null)
  const popupLinks={one:'https://www.google.com/',two:'https://www.tutorialspoint.com/',three:'https://www.tutorialsteacher.com/'}
  return <><PageTitle title="Popup" trail={[['Home','/'],['More','/Popup'],['Popup','/Popup']]}/>
    <div className="tabs-box"><div className="tab-buttons"><button className="active">Popups</button></div><div className="popup-grid">
      <a className="popup-link" href={popupLinks.one} target="_blank" rel="noreferrer">Popup One</a><a className="popup-link" href={popupLinks.two} target="_blank" rel="noreferrer">Popup Two</a><a className="popup-link" href={popupLinks.three} target="_blank" rel="noreferrer">Popup Three</a>
      <a className="popup-link" href={popupLinks.one} target="_blank" rel="noreferrer">Popup Duplicate</a>
      <button onClick={()=>window.open('/Popup','magnus_duplicate','width=900,height=650')}>Duplicate Tab</button>
      <button onClick={()=>{popupRef.current=window.open('','magnus_window','width=700,height=500'); if(popupRef.current){popupRef.current.document.write('<html><body style="font-family:Arial;padding:24px"><h2>In Window Popup</h2><p>This popup opened in a separate browser window.</p><button onclick="window.close()">Close</button></body></html>')}}}>In Window Popup</button>
      <button onClick={()=>window.alert('This is an alert Box!')}>Alert Box</button>
      <button onClick={()=>window.confirm('Confirm Message Box')}>Confirm Box</button>
      <button onClick={()=>window.prompt('Enter Your Name:', 'JALA Academy- A Place to find your Dream Job')}>Prompt Box</button>
    </div></div>
  </>
}

function LinksPage() {
  const [tab,setTab]=useState(0)
  return <><PageTitle title="Links" trail={[['Home','/'],['More','/Links'],['Links','/Links']]}/>
    <div className="tabs-box"><div className="tab-buttons">{['Working Links','Broken Links','Image Links','Status Codes'].map((x,i)=><button className={tab===i?'active':''} onClick={()=>setTab(i)} key={x}>{x}</button>)}</div>
    <div className="links-content">{tab===0&&<div className="working-links"><a href="https://www.workinglinks.co.uk/" target="_blank" rel="noreferrer">Link 1</a><a href="https://www.google.com/" target="_blank" rel="noreferrer">Link 2</a><a href="https://jalatechnologies.com/" target="_blank" rel="noreferrer">Link 3</a></div>}
    {tab===1&&<div className="broken-links">{[1,2,3].map(n=><a className="broken-link" href="https://magnus.jalatechnologies.com/Home/www.brokenlinkcheck.com/" target="_blank" rel="noreferrer" key={n}>Link {n}</a>)}</div>}
    {tab===2&&<div className="image-links"><a href="https://growictechnologies.com" aria-label="Growic Technologies">G<sup>-</sup> Growic</a><a href="https://linkedin.com" aria-label="LinkedIn">in</a><a href="https://google.com" aria-label="Google">G</a><a href="https://jalaacademy.com" aria-label="JALA Technologies">JALA <small>TECHNOLOGIES</small></a></div>}
    {tab===3&&<div className="status-codes"><a className="green" href="https://www.restapitutorial.com/httpstatuscodes" target="_blank" rel="noreferrer">200</a><a className="blue" href="https://magnus.jalatechnologies.com/ErrorHandler/RedirectPermanently" target="_blank" rel="noreferrer">301</a><a className="orange" href="https://magnus.jalatechnologies.com/ErrorHandler/NotFound" target="_blank" rel="noreferrer">404</a><a className="red" href="https://magnus.jalatechnologies.com/ErrorHandler/InternalServerError" target="_blank" rel="noreferrer">500</a></div>}</div></div>
  </>
}

function CssPage() {
  const [tab,setTab]=useState(0)
  const tabs=['Links','Labels','Buttons','Alerts','Progress Bars']
  return <><PageTitle title="Css Properties" trail={[['Home','/'],['More','/CssProperty'],['CSS Properties','/CssProperty']]}/>
    <div className="tabs-box"><div className="tab-buttons">{tabs.map((x,i)=><button className={tab===i?'active':''} onClick={()=>setTab(i)} key={x}>{x}</button>)}</div>
    <div className="css-content">{tab===0&&<div className="css-links"><a className="red" href="http://www.growictech.com/" target="_blank" rel="noreferrer">Link 1</a><a href="http://www.growictech.com/" target="_blank" rel="noreferrer">Link 2</a><a className="green" href="https://www.google.com/" target="_blank" rel="noreferrer">Link 3</a><a className="orange" href="https://www.growictech.com:2096/" target="_blank" rel="noreferrer">Link 4</a><a href="https://www.restapitutorial.com/httpstatuscodes" target="_blank" rel="noreferrer">Link 5</a></div>}
    {tab===1&&<div className="css-labels"><span>Default</span><span className="primary">Primary</span><span className="success">Success</span><span className="info">Info</span><span className="warning">Warning</span><span className="danger">Danger</span></div>}
    {tab===2&&<div className="css-buttons"><button>Default</button><button className="primary">Primary</button><button className="success">Success</button><button className="info">Info</button><button className="warning">Warning</button><button className="danger">Danger</button></div>}
    {tab===3&&<div className="alerts"><div className="success">Success! Indicates a successful or positive action.</div><div className="info">Info! Indicates a neutral informative change or action.</div><div className="warning">Warning! Indicates a warning that might need attention.</div><div className="danger">Danger! Indicates a dangerous or potentially negative action.</div></div>}
    {tab===4&&<div className="progress-bars"><div><span style={{width:'60%'}}/></div><div className="info"><span style={{width:'35%'}}/></div><div className="warning"><span style={{width:'75%'}}/></div><div className="danger"><span style={{width:'92%'}}/></div></div>}</div></div>
  </>
}

function IFramePage() {
  return <><PageTitle title="iFrames" trail={[['Home','/'],['More','/IFrame'],['iFrames','/IFrame']]}/>
    <div className="tabs-box"><div className="tab-buttons"><button className="active">Iframes</button></div>
    <div className="iframes"><div className="frame-one"><h2>Frame One</h2></div><div className="frame-two"><h2>Frame Two</h2><div className="embedded-shell"><header>Magnus</header><div className="embedded-menu">☰</div><div className="embedded-home">Welcome to JALA Academy</div></div></div><h2 className="frame-three-title">Frame Three</h2></div></div>
  </>
}

function EmployeeEdit() {
  const location=useLocation()
  const {id}=useParams()
  const [employee,setEmployee]=useState<Employee | undefined>(location.state as Employee | undefined)
  useEffect(()=>{
    if(employee || !id) return
    fetch('http://localhost:3001/api/employees').then(r=>r.json()).then((rows:Employee[])=>setEmployee(rows.find(r=>String(r.id)===id)))
  },[id])
  return employee ? <EmployeeCreate edit={employee}/> : <div className="form-error">Loading employee...</div>
}

function App() {
  return <BrowserRouter><Routes>
    <Route path="/login" element={<LoginPage/>}/>
    <Route path="/" element={<Protected><HomePage/></Protected>}/>
    <Route path="/Employee/Create" element={<Protected><EmployeeCreate/></Protected>}/>
    <Route path="/Employee/Search" element={<Protected><EmployeeSearch/></Protected>}/>
    <Route path="/Employee/Edit/:id" element={<Protected><EmployeeEdit/></Protected>}/>
    <Route path="/Tabs" element={<Protected><TabsPage/></Protected>}/>
    <Route path="/Menu" element={<Protected><MenuPage/></Protected>}/>
    <Route path="/Autocomplete" element={<Protected><AutocompletePage/></Protected>}/>
    <Route path="/Collapsible" element={<Protected><CollapsiblePage/></Protected>}/>
    <Route path="/Images" element={<Protected><ImagesPage/></Protected>}/>
    <Route path="/Slider" element={<Protected><SliderPage/></Protected>}/>
    <Route path="/Tooltip" element={<Protected><TooltipPage/></Protected>}/>
    <Route path="/Popup" element={<Protected><PopupPage/></Protected>}/>
    <Route path="/Links" element={<Protected><LinksPage/></Protected>}/>
    <Route path="/CssProperty" element={<Protected><CssPage/></Protected>}/>
    <Route path="/IFrame" element={<Protected><IFramePage/></Protected>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes></BrowserRouter>
}

export default App
