import { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import api from '../../api';

function Stat({ label, value }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
      <div className="text-sm text-slate-400">{label}</div>
      <div className="mt-2 text-3xl font-black text-white">{value}</div>
    </div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    api.get('/admin/dashboard').then((res) => setStats(res.data.stats || {})).catch(() => setStats({}));
  }, []);

  return (
    <AdminLayout>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Stat label="Customers" value={stats.users ?? 0} />
        <Stat label="Products" value={stats.products ?? 0} />
        <Stat label="Orders" value={stats.orders ?? 0} />
        <Stat label="Revenue" value={`₹${stats.revenue ?? 0}`} />
      </div>
    </AdminLayout>
  );
}