import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff, ArrowRight, LockKeyhole } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try {
      const user = await login(form.email, form.password);
      navigate(user.role === "admin" ? "/admin" : location.state?.from || "/");
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  return <main className="auth-page"><div className="auth-visual"><div className="auth-visual-inner"><div className="eyebrow light">WELCOME BACK</div><h1>Good to<br/>see <em>you.</em></h1><p>Your next great find is just a few clicks away.</p><div className="auth-visual-photo"><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=85" alt="Shopping lifestyle"/></div></div></div>
    <div className="auth-panel"><div className="auth-form-wrap"><div className="auth-icon"><LockKeyhole/></div><div className="eyebrow">YOUR SHOP, YOUR WAY</div><h2>Sign in to ShopEase</h2><p className="auth-subtitle">Pick up right where you left off.</p>
      {error && <div className="alert error">{error}</div>}
      <form onSubmit={handleSubmit} className="form-stack">
        <label>Email address<input type="email" autoComplete="email" required placeholder="you@example.com" value={form.email} onChange={e => setForm({...form,email:e.target.value})}/></label>
        <label>Password<div className="password-wrap"><input type={show ? "text" : "password"} autoComplete="current-password" required placeholder="Enter your password" value={form.password} onChange={e => setForm({...form,password:e.target.value})}/><button type="button" onClick={() => setShow(!show)} aria-label="Toggle password visibility">{show ? <EyeOff/> : <Eye/>}</button></div></label>
        <button className="btn btn-dark btn-full" disabled={busy}>{busy ? "Signing in..." : "Sign in"} <ArrowRight size={18}/></button>
      </form>
      <p className="auth-switch">New to ShopEase? <Link to="/register">Create an account</Link></p>
      <p className="auth-footnote">By continuing, you agree to our terms and privacy policy.</p>
    </div></div></main>;
}