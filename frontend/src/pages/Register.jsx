import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, UserRound } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(e) {
    e.preventDefault(); setError(""); setSuccess(""); setBusy(true);
    try {
      await register(form.name, form.email, form.password);
      setSuccess("Your account is ready. Please sign in.");
      setTimeout(() => navigate("/login"), 900);
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  return <main className="auth-page"><div className="auth-visual register-visual"><div className="auth-visual-inner"><div className="eyebrow light">THE GOOD FINDS START HERE</div><h1>Come on in.<br/><em>Stay awhile.</em></h1><p>Create an account and make your everyday shopping a little easier.</p><div className="auth-visual-photo"><img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&q=85" alt="Modern store interior"/></div></div></div>
    <div className="auth-panel"><div className="auth-form-wrap"><div className="auth-icon"><UserRound/></div><div className="eyebrow">A BETTER WAY TO SHOP</div><h2>Create your account</h2><p className="auth-subtitle">It only takes a moment to get started.</p>
      {error && <div className="alert error">{error}</div>}{success && <div className="alert success">{success}</div>}
      <form onSubmit={handleSubmit} className="form-stack">
        <label>Full name<input required minLength="2" placeholder="Your name" value={form.name} onChange={e => setForm({...form,name:e.target.value})}/></label>
        <label>Email address<input type="email" required placeholder="you@example.com" value={form.email} onChange={e => setForm({...form,email:e.target.value})}/></label>
        <label>Password<input type="password" required minLength="6" placeholder="At least 6 characters" value={form.password} onChange={e => setForm({...form,password:e.target.value})}/></label>
        <button className="btn btn-dark btn-full" disabled={busy}>{busy ? "Creating account..." : "Create account"} <ArrowRight size={18}/></button>
      </form>
      <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
    </div></div></main>;
}