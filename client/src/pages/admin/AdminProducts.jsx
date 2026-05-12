import AdminLayout from '../../components/AdminLayout';

export default function AdminProducts() {
  return (
    <AdminLayout>
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-white">
        <h1 className="text-2xl font-black">Manage Products</h1>
        <p className="mt-2 text-slate-400">Create, edit, and organize product variants, stock, and discounts.</p>
      </div>
    </AdminLayout>
  );
}