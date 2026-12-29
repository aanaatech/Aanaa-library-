import { useEffect, useState } from 'react';
import { Link, NavLink, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import {
  ArrowRight, BookOpen, BrainCircuit, CheckCircle2, GraduationCap,
  LayoutDashboard, Library, LogOut, Menu, ShieldCheck, Sparkles,
  Trophy, Users, X
} from 'lucide-react';
import {
  createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged,
  signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile
} from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db, firebaseConfigured } from './firebase.js';

const subjects = [
  ['Mathematics','Algebra, geometry, statistics and more','∑','mint'],
  ['Physics','Understand the world through science','⚛','blue'],
  ['Chemistry','Explore matter and reactions','⚗','peach'],
  ['Biology','Discover life and living systems','♧','lavender'],
  ['English','Build confident communication skills','Aa','yellow'],
  ['Economics','Learn how choices shape our world','◒','blue']
];

function Header({ user }) {
  const [open, setOpen] = useState(false);
  return <header className="header">
    <Link className="brand" to="/"><span className="brand-mark"><BookOpen/></span>Aanaa<span className="brand-light">Library</span></Link>
    <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'nav nav-open' : 'nav'}>
      <a href="/#subjects" onClick={() => setOpen(false)}>Explore</a>
      <a href="/#exams" onClick={() => setOpen(false)}>Entrance exams</a>
      <a href="/#about" onClick={() => setOpen(false)}>About</a>
      {user ? <Link to="/dashboard">My workspace</Link> : <Link to="/login">Sign in</Link>}
      <Link className="button button-small" to={user ? '/dashboard' : '/login'}>{user ? 'Dashboard' : 'Get started'} <ArrowRight size={16}/></Link>
    </nav>
  </header>;
}

function Home() {
  return <>
    <section className="hero">
      <div>
        <div className="eyebrow"><Sparkles size={14}/> YOUR LEARNING JOURNEY STARTS HERE</div>
        <h1>Knowledge opens<br/><span>every door.</span></h1>
        <p className="hero-text">A better way to learn, practise and prepare. Explore trusted study resources and build the confidence to reach your goals.</p>
        <div className="hero-actions"><Link className="button" to="/login">Start learning <ArrowRight size={17}/></Link><a className="text-link" href="#subjects">Explore subjects →</a></div>
        <div className="hero-proof"><b>Grades 9–12</b><small> · Learn at your own pace</small></div>
      </div>
      <div className="hero-art"><div className="art-orbit"/><div className="art-card"><div className="eyebrow">YOUR NEXT CHAPTER</div><div className="book-illustration"><BookOpen size={76}/></div><h3>Keep growing.</h3><p>One lesson at a time.</p><div className="progress-track"><span/></div></div><div className="floating-note note-top"><BrainCircuit/><span><b>Think deeper</b><small>Understand concepts</small></span></div><div className="floating-note note-bottom"><Trophy/><span><b>Reach your goals</b><small>Prepare with confidence</small></span></div></div>
    </section>
    <section className="trust-strip"><div><GraduationCap/><span><b>Grades 9–12</b><small>School resources</small></span></div><div><Library/><span><b>Study library</b><small>Organized learning</small></span></div><div><ShieldCheck/><span><b>Student-first</b><small>Built for your success</small></span></div><div><BrainCircuit/><span><b>AI learning tools</b><small>Support when you need it</small></span></div></section>
    <section className="section" id="subjects"><div className="section-heading"><div><div className="eyebrow">LEARN SOMETHING NEW</div><h2>Explore your subjects</h2><p>Find learning materials that make difficult ideas easier to understand.</p></div><Link className="text-link" to="/login">View learning library →</Link></div><div className="subject-grid">{subjects.map(([name,detail,icon,color])=><article className="subject-card" key={name}><div className={'subject-icon '+color}>{icon}</div><span className="subject-grade">GRADES 9–12</span><h3>{name}</h3><p>{detail}</p><Link to="/login" aria-label={'Explore '+name}><ArrowRight size={18}/></Link></article>)}</div></section>
    <section className="exam-band" id="exams"><div className="exam-icon"><Trophy size={30}/></div><div><div className="eyebrow">YOUR NEXT BIG STEP</div><h2>Prepare for your university entrance exam.</h2><p>Practise with structured assessments and track your progress.</p></div><Link className="button button-white" to="/login">Explore exam prep <ArrowRight size={16}/></Link></section>
    <section className="section feature-section" id="about"><div className="feature-copy"><div className="eyebrow">MORE THAN A LIBRARY</div><h2>Learning should feel clear, focused and possible.</h2><p>Aanaa Library brings study resources, practice and learning support together in one welcoming place.</p><ul><li><CheckCircle2/> Organized resources for each grade</li><li><CheckCircle2/> Practice that builds understanding</li><li><CheckCircle2/> A focused space for your progress</li></ul></div><div className="feature-panel"><div className="eyebrow">YOUR LEARNING SPACE</div><h3>Welcome back, learner ✦</h3><p>Your next step is waiting.</p><div className="panel-stat-row"><div><BookOpen/><b>Study library</b><small>Explore resources</small></div><div><Trophy/><b>Exam practice</b><small>Build confidence</small></div></div><div className="panel-tip"><Sparkles/><span><b>Small steps matter</b><small>Make time for learning today.</small></span></div></div></section>
    <footer className="footer"><Link className="brand" to="/">Aanaa<span className="brand-light">Library</span></Link><span>Learn with purpose. Grow with confidence.</span><small>© {new Date().getFullYear()} Aanaa Library</small></footer>
  </>;
}

function AuthPage({ user }) {
  const navigate = useNavigate();
  const [mode, setMode] = useState('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  if (user) return <Navigate to="/dashboard" replace/>;
  const friendlyError = (code) => ({
    'auth/invalid-email':'Please enter a valid email address.',
    'auth/user-not-found':'No account was found with that email.',
    'auth/wrong-password':'The password is incorrect.',
    'auth/invalid-credential':'Email or password is incorrect.',
    'auth/email-already-in-use':'An account already exists with this email.',
    'auth/weak-password':'Use a password with at least 6 characters.',
    'auth/popup-closed-by-user':'The Google sign-in window was closed.',
    'auth/too-many-requests':'Too many attempts. Please wait and try again.'
  }[code] || 'Something went wrong. Please try again.');
  async function submit(e) {
    e.preventDefault();
    if (!firebaseConfigured || !auth || !db) return;
    setBusy(true); setError('');
    try {
      if (mode === 'signup') {
        const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
        if (name.trim()) await updateProfile(credential.user, { displayName: name.trim() });
        await setDoc(doc(db, 'users', credential.user.uid), {
          uid: credential.user.uid, displayName: name.trim(), email: credential.user.email,
          role: 'student', createdAt: serverTimestamp()
        });
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(friendlyError(err.code));
    } finally { setBusy(false); }
  }
  async function googleSignIn() {
    if (!firebaseConfigured || !auth || !db) return;
    setBusy(true); setError('');
    try {
      const result = await signInWithPopup(auth, new GoogleAuthProvider());
      const profileRef = doc(db, 'users', result.user.uid);
      const profileSnapshot = await getDoc(profileRef);
      if (!profileSnapshot.exists()) {
        await setDoc(profileRef, {
          uid: result.user.uid, displayName: result.user.displayName || '',
          email: result.user.email, role: 'student', createdAt: serverTimestamp()
        });
      }
      navigate('/dashboard', { replace: true });
    } catch (err) { setError(friendlyError(err.code)); }
    finally { setBusy(false); }
  }
  return <main className="auth-page"><div className="auth-card">
    <Link className="brand" to="/">Aanaa<span className="brand-light">Library</span></Link>
    <div className="eyebrow">WELCOME TO YOUR LEARNING SPACE</div>
    <h1>{mode === 'signin' ? 'Sign in to continue.' : 'Create your account.'}</h1>
    <p>Access your study materials, practice and progress.</p>
    <div className={'config-status '+(firebaseConfigured?'configured':'')}>{firebaseConfigured ? 'Firebase configuration detected' : 'Add your Firebase settings to activate authentication.'}</div>
    {error && <div className="auth-error" role="alert">{error}</div>}
    <form onSubmit={submit}>
      {mode === 'signup' && <><label htmlFor="name">Full name</label><input id="name" value={name} onChange={e=>setName(e.target.value)} placeholder="Your full name" required disabled={!firebaseConfigured || busy}/></>}
      <label htmlFor="email">Email address</label><input id="email" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required disabled={!firebaseConfigured || busy}/>
      <label htmlFor="password">Password</label><input id="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 6 characters" minLength={6} required disabled={!firebaseConfigured || busy}/>
      <button className="button auth-submit" type="submit" disabled={!firebaseConfigured || busy}>{busy ? 'Please wait…' : mode === 'signin' ? 'Sign in' : 'Create account'} <ArrowRight size={17}/></button>
    </form>
    <button className="google-button" onClick={googleSignIn} disabled={!firebaseConfigured || busy}>Continue with Google</button>
    <p className="auth-switch">{mode === 'signin' ? "Don't have an account?" : 'Already have an account?'} <button onClick={()=>{setMode(mode==='signin'?'signup':'signin');setError('');}}>{mode==='signin'?'Create account':'Sign in'}</button></p>
    <p className="auth-note">New accounts are created with the student role. Administrator privileges must be assigned securely by a trusted backend.</p>
    <Link className="back-link" to="/">← Back to home</Link>
  </div></main>;
}

function ProtectedRoute({ user, loading, children }) {
  if (loading) return <main className="auth-page"><p>Checking your session…</p></main>;
  return user ? children : <Navigate to="/login" replace/>;
}

function Dashboard({ user }) {
  const navigate = useNavigate();
  async function logout() { await signOut(auth); navigate('/', { replace: true }); }
  return <main className="dashboard"><aside className="dash-sidebar"><Link className="brand" to="/">Aanaa<span className="brand-light">Library</span></Link><div className="dash-label">WORKSPACE</div><NavLink to="/dashboard"><LayoutDashboard/> Overview</NavLink><NavLink to="/dashboard"><Library/> My library</NavLink><NavLink to="/dashboard"><Trophy/> Exam practice</NavLink><NavLink to="/dashboard"><Users/> Study community</NavLink><div className="dash-bottom"><ShieldCheck/> Secure learning space</div></aside><section className="dash-content"><div className="dash-top"><div><div className="eyebrow">STUDENT WORKSPACE</div><h1>Welcome, {user.displayName || user.email?.split('@')[0] || 'learner'}.</h1></div><button className="button button-small" onClick={logout}><LogOut size={15}/> Sign out</button></div><div className="setup-banner"><div><b>Your learning space is ready for its next phase.</b><p>Study library, entrance exam practice and your progress tools will appear here as they are connected.</p></div><Sparkles/></div><h2>Explore your learning</h2><div className="subject-grid">{subjects.slice(0,4).map(([name,detail,icon,color])=><article className="subject-card" key={name}><div className={'subject-icon '+color}>{icon}</div><span className="subject-grade">GRADES 9–12</span><h3>{name}</h3><p>{detail}</p></article>)}</div></section></main>;
}

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!auth) { setLoading(false); return undefined; }
    return onAuthStateChanged(auth, currentUser => { setUser(currentUser); setLoading(false); });
  }, []);
  return <><Header user={user}/><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/login" element={<AuthPage user={user}/>}/>
    <Route path="/dashboard" element={<ProtectedRoute user={user} loading={loading}><Dashboard user={user}/></ProtectedRoute>}/>
    <Route path="*" element={<Home/>}/>
  </Routes></>;
}