import React, { useState } from 'react'
import { BrowserRouter, Link } from 'react-router-dom'
import './styles.css'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000'
function Brand(){return <Link className="brand" to="/"><span className="brand-mark">U</span> upskill<span style={{color:'#20b8a6'}}>.</span></Link>}

function Register(){
 const [form,setForm]=useState({name:'',email:'',password:'',confirmPassword:'',role:'learner'})
 const [busy,setBusy]=useState(false),[error,setError]=useState(''),[success,setSuccess]=useState('')
 const update=e=>setForm({...form,[e.target.name]:e.target.value})
 async function submit(e){
  e.preventDefault();setError('');setSuccess('')
  if(form.name.trim().length<2){setError('Please enter your full name.');return}
  if(form.password.length<8){setError('Password must contain at least 8 characters.');return}
  if(form.password!==form.confirmPassword){setError('The passwords do not match.');return}
  setBusy(true)
  try{
   const res=await fetch(`${API}/api/auth/register`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:form.name.trim(),email:form.email.trim(),password:form.password,role:form.role})})
   const data=await res.json().catch(()=>({}))
   if(!res.ok)throw new Error(data.message||data.error||'Registration failed. Please try again.')
   setSuccess(data.message||'Your account has been created. You can now sign in.')
   setForm({name:'',email:'',password:'',confirmPassword:'',role:'learner'})
  }catch(err){setError(err.message||'Could not connect to the server. Please try again.')}
  finally{setBusy(false)}
 }
 return <div className="auth-page"><aside className="auth-aside"><Brand/><div className="aside-copy"><span className="eyebrow">Start something great</span><h1>Make learning part of your everyday.</h1><p>Create your UpSkill account and take the first step toward building practical skills, one lesson at a time.</p></div><div className="aside-bottom">UPSKILL LMS · LEARN WITHOUT LIMITS</div></aside>
 <main className="auth-main"><div className="auth-card"><Link className="back-link" to="/">← Back to home</Link><h2>Create your account</h2><p className="auth-sub">Join UpSkill and start your learning journey today.</p>
 {error&&<div className="error-msg" role="alert">{error}</div>}{success&&<div className="success-msg" role="status">{success}</div>}
 <form onSubmit={submit}>
  <div className="form-field"><label htmlFor="name">Full name</label><input id="name" name="name" placeholder="Your full name" autoComplete="name" value={form.name} onChange={update} required/></div>
  <div className="form-field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" value={form.email} onChange={update} required/></div>
  <div className="form-field"><label htmlFor="role">I want to join as</label><select id="role" name="role" value={form.role} onChange={update}><option value="learner">Learner</option><option value="instructor">Instructor</option></select></div>
  <div className="form-field"><label htmlFor="password">Password</label><input id="password" name="password" type="password" placeholder="At least 8 characters" autoComplete="new-password" value={form.password} onChange={update} minLength="8" required/></div>
  <div className="form-field"><label htmlFor="confirmPassword">Confirm password</label><input id="confirmPassword" name="confirmPassword" type="password" placeholder="Re-enter your password" autoComplete="new-password" value={form.confirmPassword} onChange={update} required/></div>
  <p className="tiny-note" style={{marginTop:0,marginBottom:17}}>By creating an account, you agree to use UpSkill responsibly and keep your sign-in details secure.</p>
  <button className="btn btn-primary full-width" type="submit" disabled={busy}>{busy?'Creating account…':'Create account →'}</button>
 </form>
 <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
 </div></main></div>
}
function App(){return <BrowserRouter><Register/></BrowserRouter>}
export default App
