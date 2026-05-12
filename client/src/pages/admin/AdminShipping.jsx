import AdminLayout from '../../components/AdminLayout';

export default function AdminShipping() {
  return (
    <AdminLayout>
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-white">
        <h1 className="text-2xl font-black">Shipping Settings</h1>
        <p className="mt-2 text-slate-400">Adjust flat charges, free shipping threshold, and Shiprocket mode.</p>
      </div>
    </AdminLayout>
  );
}