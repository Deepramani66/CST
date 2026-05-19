export function SkeletonRow() {
  return (
    <tr className="border-b border-gray-100">
      <td className="px-4 py-3">
        <div className="h-4 w-20 bg-gray-100 rounded animate-pulse" />
      </td>

      <td className="px-4 py-3">
        <div className="h-4 w-28 bg-gray-100 rounded animate-pulse" />
      </td>

      <td className="px-4 py-3 hidden sm:table-cell">
        <div className="h-4 w-40 bg-gray-100 rounded animate-pulse" />
      </td>

      <td className="px-4 py-3">
        <div className="h-5 w-16 bg-gray-100 rounded-full animate-pulse" />
      </td>

      <td className="px-4 py-3 hidden md:table-cell">
        <div className="h-4 w-24 bg-gray-100 rounded animate-pulse" />
      </td>

      <td className="px-4 py-3">
        <div className="h-8 w-8 bg-gray-100 rounded-lg animate-pulse" />
      </td>
    </tr>
  );
}

export function SkeletonTable({ rows = 5 }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-100">
        <div className="h-4 w-32 bg-gray-100 rounded animate-pulse" />
      </div>

      <table className="w-full">
        <tbody>
          {Array.from({ length: rows }).map((_, i) => (
            <SkeletonRow key={i} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-4 animate-pulse">
      <div className="h-4 w-32 bg-gray-100 rounded" />

      <div className="h-8 w-20 bg-gray-100 rounded" />
    </div>
  );
}