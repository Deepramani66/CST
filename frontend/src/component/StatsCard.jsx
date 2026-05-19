export default function StatsCard({
  label,
  value,
  icon,
  trend,
  color,
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-sm transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div
          className={`flex items-center justify-center w-10 h-10 rounded-lg ${color}`}
        >
          {icon}
        </div>

        {trend && (
          <span
            className={`text-xs font-medium px-2 py-0.5 rounded-full ${
              trend.positive
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-red-50 text-red-700'
            }`}
          >
            {trend.positive ? '+' : ''}
            {trend.value}%
          </span>
        )}
      </div>

      <p className="text-2xl font-semibold text-slate-900 tracking-tight">
        {value}
      </p>

      <p className="text-sm text-slate-500 mt-0.5">
        {label}
      </p>
    </div>
  );
}