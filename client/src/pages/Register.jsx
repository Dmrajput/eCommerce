import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import SEO from '../components/SEO';
import api from '../api';
import { setCredentials } from '../redux/slices/authSlice';

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    try {
      const response = await api.post('/auth/register', form);
      dispatch(setCredentials(response.data));
      navigate('/profile');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <section className="container-shell mx-auto max-w-lg py-10">
      <SEO title="Register" description="Create your customer account." />
      <form className="card space-y-4 p-8" onSubmit={submit}>
        <h1 className="text-3xl font-black text-slate-900">Register</h1>
        <p className="text-slate-500">Create your customer account.</p>
        {error && <div className="rounded-2xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">{error}</div>}
        <input className="input" placeholder="Full name" value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} />
        <input className="input" placeholder="Email" value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} />
        <input className="input" placeholder="Phone" value={form.phone} onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))} />
        <input className="input" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))} />
        <button type="submit" className="btn-primary w-full">Create account</button>
        <p className="text-center text-sm text-slate-500">Already have an account? <Link to="/login" className="font-semibold text-brand-700">Login</Link></p>
      </form>
    </section>
  );
}