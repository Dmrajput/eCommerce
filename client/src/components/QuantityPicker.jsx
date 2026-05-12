export default function QuantityPicker({ value, onChange, min = 1, max = 20 }) {
  return (
    <div className="inline-flex items-center rounded-full border border-slate-200 bg-white px-2 py-1">
      <button type="button" className="h-9 w-9 rounded-full text-lg font-semibold text-slate-700" onClick={() => onChange(Math.max(min, value - 1))}>-</button>
      <span className="w-10 text-center text-sm font-semibold text-slate-900">{value}</span>
      <button type="button" className="h-9 w-9 rounded-full text-lg font-semibold text-slate-700" onClick={() => onChange(Math.min(max, value + 1))}>+</button>
    </div>
  );
}