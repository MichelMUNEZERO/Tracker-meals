import { useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import {
  CalendarDays, ChartNoAxesColumnIncreasing, CheckCircle2, Coffee,
  History, LogOut, Menu, Moon, QrCode, Search, Settings, Sun,
  Users, Utensils, X
} from 'lucide-react';

const accounts = {
  'admin@trackers.com': { name: 'Admin User', role: 'admin', password: 'admin123' },
  'michel@example.com': { name: 'Michel Munezero', role: 'user', password: 'password' },
  'scanner@trackers.com': { name: 'Scanner Agent', role: 'scanner', password: 'scanner123' }
};

const members = [
  { name: 'Michel Munezero', email: 'michel@example.com', role: 'User', status: 'Active', plan: 'B/L' },
  { name: 'John Doe', email: 'john@example.com', role: 'User', status: 'Active', plan: 'B/L/D' },
  { name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Inactive', plan: 'None' }
];

function getSession() {
  try { return JSON.parse(localStorage.getItem('meal-session')) || null; } catch { return null; }
}

function Brand({ name = 'Michel Events' }) {
  return <div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-amber-500 font-black text-white">M</div><span className="font-bold">{name}</span></div>;
}

function Landing() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
          <Brand />
          <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex"><a href="#about">About</a><a href="#services">Services</a><a href="#gallery">Gallery</a></nav>
          <button onClick={() => navigate('/login')} className="hidden rounded-lg bg-slate-800 px-5 py-2.5 text-sm font-bold text-white md:block">Sign in</button>
          <button onClick={() => setOpen(!open)} className="md:hidden" aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
        </div>
        {open && <div className="grid gap-3 border-t px-5 py-4 font-semibold md:hidden"><a href="#about">About</a><a href="#services">Services</a><a href="#gallery">Gallery</a><button onClick={() => navigate('/login')} className="rounded-lg bg-slate-800 px-4 py-3 text-left text-white">Sign in</button></div>}
      </header>
      <main>
        <section id="about" className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
          <div><p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-amber-600">Meal access made simple</p><h1 className="text-4xl font-extrabold leading-tight text-slate-900 md:text-6xl">Track meals. Manage access. Serve better.</h1><p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">A practical meal management workspace for members, administrators, and scanning teams.</p><button onClick={() => navigate('/login')} className="mt-8 rounded-xl bg-amber-500 px-6 py-3.5 font-bold text-white shadow-lg shadow-amber-500/20">Open workspace</button></div>
          <div className="relative overflow-hidden rounded-3xl bg-slate-800 p-8 shadow-2xl">
            <div className="grid grid-cols-2 gap-4">{[[Users,'Members','1,248'],[Utensils,'Meals served','842'],[CheckCircle2,'Check-ins','96%'],[CalendarDays,'Available plans','12']].map(([Icon,label,value]) => <div key={label} className="rounded-2xl border border-white/10 bg-white/10 p-5 text-white"><Icon className="mb-8 text-amber-400" /><strong className="block text-3xl">{value}</strong><span className="text-sm text-slate-300">{label}</span></div>)}</div>
          </div>
        </section>
        <section id="services" className="border-y border-slate-200 bg-white py-16"><div className="mx-auto max-w-7xl px-5"><p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-600">Platform features</p><h2 className="mt-3 text-3xl font-bold">Everything in one workspace</h2><div className="mt-8 grid gap-5 md:grid-cols-3">{[[QrCode,'QR meal access','Generate and verify meal passes for every member.'],[Users,'Member management','Search members and manage plans and account status.'],[ChartNoAxesColumnIncreasing,'Clear reporting','Review attendance and meal activity at a glance.']].map(([Icon,title,text]) => <article key={title} className="rounded-2xl border border-slate-200 p-6"><div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-amber-50 text-amber-600"><Icon /></div><h3 className="text-lg font-bold">{title}</h3><p className="mt-2 leading-7 text-slate-600">{text}</p></article>)}</div></div></section>
        <section id="gallery" className="mx-auto max-w-7xl px-5 py-16"><div className="grid gap-5 md:grid-cols-3">{[['/src/lib/Photo/Discovery School logo.jpg','Community partners'],['/src/lib/Photo/portrait_ur_logo.jpg','Meal programmes'],['/src/lib/Photo/LOGO-PAM-300x151.jpg','Regional operations']].map(([src,label]) => <div key={label} className="overflow-hidden rounded-2xl border border-slate-200 bg-white"><img src={src} alt="" className="h-44 w-full object-contain p-5" /><p className="border-t px-5 py-4 font-bold">{label}</p></div>)}</div></section>
      </main>
      <footer className="bg-slate-900 px-5 py-8 text-slate-300"><div className="mx-auto flex max-w-7xl justify-between text-sm"><span>Michel Events</span><span>Meal access & attendance management</span></div></footer>
    </div>
  );
}

function Login() {
  const navigate = useNavigate();
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [error,setError] = useState('');
  function submit(event) {
    event.preventDefault();
    const account = accounts[email.trim().toLowerCase()];
    if (!account || account.password !== password) { setError('Invalid email or password'); return; }
    localStorage.setItem('meal-session', JSON.stringify({ name: account.name, email, role: account.role }));
    navigate(account.role === 'admin' ? '/admin' : account.role === 'scanner' ? '/scanner' : '/dashboard');
  }
  return <div className="grid min-h-screen place-items-center bg-slate-100 px-5"><div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl"><button onClick={() => navigate('/')} className="mb-8 text-sm font-bold text-slate-500">← Back to home</button><div className="mb-8 text-center"><div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-amber-500 text-white"><QrCode /></div><h1 className="text-2xl font-bold">Sign in</h1><p className="mt-2 text-slate-500">Enter your account details to continue.</p></div><form onSubmit={submit} className="grid gap-5"><label className="grid gap-2 text-sm font-bold">Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-amber-500" /></label><label className="grid gap-2 text-sm font-bold">Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-amber-500" /></label>{error && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">{error}</p>}<button className="rounded-xl bg-amber-500 px-4 py-3 font-bold text-white">Sign in</button></form><div className="mt-6 rounded-xl bg-slate-50 p-4 text-xs leading-5 text-slate-500">Demo: admin@trackers.com / admin123<br />michel@example.com / password</div></div></div>;
}

function Protected({ role, children }) {
  const session = getSession();
  if (!session) return <Navigate to="/login" replace />;
  if (session.role !== role) return <Navigate to={session.role === 'admin' ? '/admin' : session.role === 'scanner' ? '/scanner' : '/dashboard'} replace />;
  return children;
}

function Shell({ children, title, role }) {
  const navigate = useNavigate();
  const session = getSession();
  const [open,setOpen] = useState(false);
  const [dark,setDark] = useState(false);
  const nav = role === 'admin'
    ? [['Overview','/admin',ChartNoAxesColumnIncreasing],['Members','/admin/members',Users],['Meals','/admin/meals',Utensils],['Settings','/admin/settings',Settings]]
    : role === 'scanner'
      ? [['Scanner','/scanner',QrCode],['History','/scanner/history',History],['Settings','/scanner/settings',Settings]]
      : [['Overview','/dashboard',ChartNoAxesColumnIncreasing],['QR code','/dashboard/qr',QrCode],['History','/dashboard/history',History],['Settings','/dashboard/settings',Settings]];
  function logout(){ localStorage.removeItem('meal-session'); navigate('/login'); }
  return <div className={dark ? 'min-h-screen bg-slate-950 text-slate-100' : 'min-h-screen bg-slate-50'}>
    <aside className={`fixed inset-y-0 left-0 z-30 w-72 transform bg-slate-800 text-white transition-transform md:translate-x-0 ${open?'translate-x-0':'-translate-x-full'}`}><div className="flex h-20 items-center justify-between px-6"><Brand name={role==='admin'?'Admin':role==='scanner'?'Scanner':'Michel Events'} /><button className="md:hidden" onClick={()=>setOpen(false)}><X /></button></div><nav className="grid gap-1 px-4">{nav.map(([label,path,Icon])=><button key={path} onClick={()=>{navigate(path);setOpen(false)}} className="flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold text-slate-300 hover:bg-white/10">{<Icon size={19}/>} {label}</button>)}</nav><button onClick={logout} className="absolute bottom-6 left-4 right-4 flex items-center gap-3 rounded-xl border border-white/10 px-4 py-3 text-sm font-semibold text-slate-300"><LogOut size={18}/>Sign out</button></aside>
    {open&&<button onClick={()=>setOpen(false)} aria-label="Close menu" className="fixed inset-0 z-20 bg-slate-950/40 md:hidden"/>}
    <div className="md:pl-72"><header className={`sticky top-0 z-10 flex h-20 items-center justify-between border-b px-5 md:px-8 ${dark?'border-slate-700 bg-slate-900':'border-slate-200 bg-white'}`}><div className="flex items-center gap-3"><button onClick={()=>setOpen(true)} className="md:hidden"><Menu /></button><div><p className="text-xs font-bold uppercase tracking-widest text-slate-400">{role} workspace</p><h1 className="text-xl font-bold">{title}</h1></div></div><div className="flex items-center gap-3"><button onClick={()=>setDark(!dark)} className="grid h-10 w-10 place-items-center rounded-full border border-slate-300">{dark?<Sun size={18}/>:<Moon size={18}/>}</button><div className="hidden text-right sm:block"><p className="text-sm font-bold">{session?.name}</p><p className="text-xs text-slate-500">{session?.email}</p></div></div></header><main className="p-5 md:p-8">{children}</main></div>
  </div>;
}

function Card({children,className=''}){return <div className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ${className}`}>{children}</div>}

function Dashboard(){const session=getSession();return <Shell title="Overview" role="user"><div className="mx-auto max-w-5xl"><p className="text-sm text-slate-500">Hello,</p><h2 className="mb-6 text-2xl font-bold">{session?.name}</h2><div className="grid gap-5 md:grid-cols-3"><Card><div className="flex items-center gap-4"><div className="grid h-12 w-12 place-items-center rounded-xl bg-slate-800 text-white"><CalendarDays /></div><div><p className="text-xs font-bold uppercase text-slate-400">Days remaining</p><strong className="text-2xl">15 / 30</strong></div></div></Card><Card><div className="flex items-center gap-4"><div className="grid h-12 w-12 place-items-center rounded-xl bg-green-600 text-white"><CheckCircle2 /></div><div><p className="text-xs font-bold uppercase text-slate-400">Plan status</p><strong className="text-xl text-green-700">Active</strong></div></div></Card><Card><div className="flex items-center gap-4"><div className="grid h-12 w-12 place-items-center rounded-xl bg-amber-500 text-white"><Utensils /></div><div><p className="text-xs font-bold uppercase text-slate-400">Included meals</p><strong className="text-xl">2 daily</strong></div></div></Card></div><h3 className="mb-4 mt-8 font-bold">Your meal plan</h3><div className="grid gap-5 md:grid-cols-3">{[[Coffee,'Breakfast','06:00–11:50',true],[Utensils,'Lunch','12:00–17:30',true],[Moon,'Dinner','18:00–22:00',false]].map(([Icon,title,time,included])=><Card key={title}><Icon className="text-amber-500"/><h4 className="mt-4 font-bold">{title}</h4><p className="mt-1 text-sm text-slate-500">{time}</p><span className={`mt-4 inline-block rounded-full px-3 py-1 text-xs font-bold ${included?'bg-green-50 text-green-700':'bg-slate-100 text-slate-500'}`}>{included?'Included':'Not included'}</span></Card>)}</div></div></Shell>}

function Admin(){const [query,setQuery]=useState('');const filtered=members.filter(m=>`${m.name} ${m.email} ${m.plan}`.toLowerCase().includes(query.toLowerCase()));return <Shell title="Overview" role="admin"><div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">{[[Users,'Total members','3'],[CheckCircle2,'Active plans','2'],[Utensils,'Check-ins today','12'],[History,'Recent records','28']].map(([Icon,label,value])=><Card key={label}><div className="flex items-center gap-4"><div className="grid h-12 w-12 place-items-center rounded-xl bg-slate-800 text-white"><Icon/></div><div><p className="text-xs font-bold uppercase text-slate-400">{label}</p><strong className="text-2xl">{value}</strong></div></div></Card>)}</div><Card className="mt-6"><div className="mb-5 flex flex-wrap items-center justify-between gap-3"><h2 className="font-bold">Members overview</h2><div className="relative"><Search className="absolute left-3 top-3 text-slate-400" size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search members…" className="rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm"/></div></div><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="border-b text-xs uppercase text-slate-400"><tr><th className="py-3">Member</th><th>Role</th><th>Status</th><th>Plan</th></tr></thead><tbody>{filtered.map(m=><tr key={m.email} className="border-b"><td className="py-4"><strong>{m.name}</strong><p className="text-slate-500">{m.email}</p></td><td>{m.role}</td><td><span className={`rounded-full px-3 py-1 text-xs font-bold ${m.status==='Active'?'bg-green-50 text-green-700':'bg-slate-100 text-slate-500'}`}>{m.status}</span></td><td>{m.plan}</td></tr>)}</tbody></table></div></Card></Shell>}

function Scanner(){const [scan,setScan]=useState('');const [result,setResult]=useState(null);function verify(event){event.preventDefault();setResult(scan.trim()?{name:'Michel Munezero',meal:'Lunch'}:null)}return <Shell title="QR scanner" role="scanner"><div className="mx-auto max-w-3xl"><Card><div className="grid h-40 place-items-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50"><div className="text-center text-slate-500"><QrCode className="mx-auto mb-3"/>Camera scanner ready</div></div><form onSubmit={verify} className="mt-5 flex gap-3"><input value={scan} onChange={e=>setScan(e.target.value)} placeholder="Enter or scan a QR code" className="min-w-0 flex-1 rounded-xl border border-slate-300 px-4 py-3"/><button className="rounded-xl bg-amber-500 px-5 font-bold text-white">Verify</button></form>{result&&<div className="mt-5 flex items-center gap-4 rounded-xl border border-green-200 bg-green-50 p-4 text-green-800"><CheckCircle2/><div><strong>Valid meal pass</strong><p className="text-sm">{result.name} · {result.meal}</p></div></div>}</Card></div></Shell>}

export default function App() {
  return <Routes><Route path="/" element={<Landing/>}/><Route path="/login" element={<Login/>}/><Route path="/dashboard/*" element={<Protected role="user"><Dashboard/></Protected>}/><Route path="/admin/*" element={<Protected role="admin"><Admin/></Protected>}/><Route path="/scanner/*" element={<Protected role="scanner"><Scanner/></Protected>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes>;
}
