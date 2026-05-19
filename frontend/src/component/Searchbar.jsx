import { Search } from 'lucide-react';

export default function SearchBar({
    value,
    onChange,
    placeholder = 'Search...',
}) {
    return (
        <div className="flex items-center bg-gray-50 rounded-lg px-3 py-2 border border-gray-200 focus-within:border-slate-300 focus-within:ring-1 focus-within:ring-slate-200 transition-all">
            <Search size={16} className="text-slate-400 mr-2 shrink-0" />

            <input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="bg-transparent text-sm text-slate-700 placeholder:text-slate-400 outline-none w-full"
            />
        </div>
    );
}