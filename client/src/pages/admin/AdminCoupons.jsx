import AdminLayout from '../../components/AdminLayout';

export default function AdminCoupons() {
  return (
    <AdminLayout>
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-white">
        <h1 className="text-2xl font-black">Manage Coupons</h1>
        <p className="mt-2 text-slate-400">Set percentage or flat coupons with limits and expiry dates.</p>
      </div>
    </AdminLayout>
  );
}