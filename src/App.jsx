import React, { useState } from 'react'
import { BrowserRouter, Link, Route, Routes, useNavigate } from 'react-router-dom'
import './styles.css'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function Brand() { return <Link className="brand" to="/"><span className="brand-mark">U</span> upskill<span style={{color:'#20b8a6'}}>.</span></Link> }

function Landing() {
  return <div className="page-shell">
    <header className="nav-wrap topbar"><Brand/><nav className="nav-links"><a href="#courses">Explore</a><a href="#features">Why UpSkill</a><Link to="/login">Log in</Link><Link className="btn btn-primary" to="/login">Get started</Link></nav></header>
    <main>
      <section className="hero"><div className="nav-wrap hero-grid">
        <div><span className="eyebrow">✦ Learn. Build. Grow.</span><h1>Build skills.<br/><span>Shape your future.</span></h1><p className="hero-copy">A smarter way to learn in-demand skills, follow structured courses, and turn your curiosity into real-world confidence.</p>
          <div className="hero-actions"><Link className="btn btn-primary" to="/login">Start learning <span style={{marginLeft:9}}>→</span></Link><a className="btn btn-outline" href="#courses">Explore courses</a></div>
          <div className="hero-note"><span className="avatar-stack"><i/><i/><i/></span><span>Learn at your pace, grow at your speed.</span></div>
        </div>
        <div className="hero-art"><div className="art-panel"><div className="art-head"><span>Your learning space</span><span className="art-tag">MY DASHBOARD</span></div>
          <div className="course-row"><div className="course-icon">⌘</div><div style={{flex:1}}><div className="course-title">Full Stack Development</div><div className="course-sub">12 lessons · Continue learning</div><div className="progress"><span/></div></div></div>
          <div className="course-row"><div className="course-icon">◈</div><div><div className="course-title">UI / UX Design</div><div className="course-sub">Build thoughtful experiences</div></div></div>
          <div className="course-row"><div className="course-icon">✳</div><div><div className="course-title">Data & Analytics</div><div className="course-sub">Turn information into insight</div></div></div>
        </div><div className="floating-card">✦ &nbsp; Small steps. Big progress.</div></div>
      </div></section>
      <section className="section" id="courses"><div className="nav-wrap"><div className="section-heading"><span className="eyebrow">A better way to learn</span><h2>Everything you need to move forward</h2><p>Learn with clear course paths, practical lessons, and a simple space to track your progress.</p></div>
        <div className="feature-grid"><article className="feature"><div className="feature-icon">▤</div><h3>Structured courses</h3><p>Follow organized lessons designed to make learning easier to understand and apply.</p></article><article className="feature"><div className="feature-icon">◎</div><h3>Learn at your pace</h3><p>Pick up where you left off and build a learning routine that works for you.</p></article><article className="feature"><div className="feature-icon">↗</div><h3>Track your progress</h3><p>Stay motivated with a clear view of your course activity and achievements.</p></article></div>
      </div></section>
    </main><footer className="footer"><div className="nav-wrap" style={{display:'flex',justifyContent:'space-between',gap:15,flexWrap:'wrap'}}><span>© {new Date().getFullYear()} UpSkill LMS</span><span>Learn without limits.</span></div></footer>
  </div>
}

function Login() {
  const [email,setEmail]=useState(''), [password,setPassword]=useState(''), [busy,setBusy]=useState(false), [error,setError]=useState(''), [success,setSuccess]=useState('')
  const navigate=useNavigate()
  async function submit(e){
    e.preventDefault(); setError(''); setSuccess('')
    if(!email.trim() || !password){setError('Please enter your email and password.');return}
    setBusy(true)
    try{
      const res=await fetch(`${API}/api/auth/login`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:email.trim(),password})})
      const data=await res.json().catch(()=>({}))
      if(!res.ok) throw new Error(data.message || data.error || 'Unable to log in. Please check your details.')
      if(data.token) localStorage.setItem('upskill_token',data.token)
      setSuccess('Login successful. Redirecting…')
      // Change this route to your team's learner/instructor dashboard route during integration.
      setTimeout(()=>navigate('/'),700)
    }catch(err){setError(err.message || 'Server connection failed. Check your API server.')}
    finally{setBusy(false)}
  }
  return <div className="auth-page"><aside className="auth-aside"><Brand/><div className="aside-copy"><span className="eyebrow">Welcome back</span><h1>Your next skill starts with one step.</h1><p>Sign in to continue your courses, keep track of your progress, and make time for what matters: learning.</p></div><div className="aside-bottom">UPSKILL LMS · LEARN WITHOUT LIMITS</div></aside>
    <main className="auth-main"><div className="auth-card"><Link className="back-link" to="/">← Back to home</Link><h2>Welcome back</h2><p className="auth-sub">Enter your details to access your UpSkill account.</p>
      {error && <div className="error-msg" role="alert">{error}</div>}{success && <div className="success-msg" role="status">{success}</div>}
      <form onSubmit={submit}><div className="form-field"><label htmlFor="email">Email address</label><input id="email" type="email" placeholder="you@example.com" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required/></div>
      <div className="form-field"><label htmlFor="password">Password</label><input id="password" type="password" placeholder="Enter your password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required/></div>
      <div className="form-meta"><label style={{display:'flex',gap:7,alignItems:'center',fontWeight:500}}><input type="checkbox" style={{accentColor:'#20b8a6'}}/> Remember me</label><a href="mailto:support@upskill.local?subject=Password%20reset%20request">Forgot password?</a></div>
      <button className="btn btn-primary full-width" type="submit" disabled={busy}>{busy?'Signing in…':'Sign in →'}</button></form>
      <p className="auth-switch">New to UpSkill? <Link to="/login">Contact your administrator</Link></p>
      <p className="tiny-note">Your account is protected. Never share your password with anyone.</p>
    </div></main></div>
}

function App(){return <BrowserRouter><Routes><Route path="/" element={<Landing/>}/><Route path="/login" element={<Login/>}/><Route path="*" element={<Landing/>}/></Routes></BrowserRouter>}
export default App
