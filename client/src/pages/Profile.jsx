import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import SEO from '../components/SEO';
import api from '../api';
import { logout, setCredentials } from '../redux/slices/authSlice';

export default function Profile() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const [profile, setProfile] = useState({ name: '', phone: '' });

  useEffect(() => {
    if (user) {
      setProfile({ name: user.name || '', phone: user.phone || '' });
    }
  }, [user]);

  const save = async (event) => {
    event.preventDefault();
    const response = await api.put('/auth/profile', profile);
    dispatch(setCredentials({ token: JSON.parse(localStorage.getItem('greencart-auth')).token, user: response.data.user }));
  };

  return (
    <section className="container-shell py-8">
      <SEO title="Profile" description="Manage customer profile and saved addresses." />
      <form className="card space-y-4 p-8" onSubmit={save}>
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-black text-slate-900">Profile</h1>
            <p className="mt-2 text-slate-500">Profile, address book, and order shortcuts live here.</p>
          </div>
          <button type="button" className="btn-soft" onClick={() => dispatch(logout())}>Logout</button>
        </div>
        <input className="input" value={profile.name} onChange={(e) => setProfile((prev) => ({ ...prev, name: e.target.value }))} />
        <input className="input" value={profile.phone} onChange={(e) => setProfile((prev) => ({ ...prev, phone: e.target.value }))} />
        <button type="submit" className="btn-primary">Save profile</button>
      </form>
    </section>
  );
}