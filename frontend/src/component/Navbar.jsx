import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  PlusCircle,
  Menu,
  X,
  Headphones,
} from 'lucide-react';

export default function Navbar({
  searchQuery,
  onSearchChange,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const pageTitle =
    location.pathname === '/'
      ? 'Dashboard'
      : location.pathname === '/tickets/new'
      ? 'New Ticket'
      : 'Ticket Details';

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="flex items-center justify-between h-14 px-4 md:px-6">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden p-1.5 rounded-lg text-slate-500 hover:bg-gray-100"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X size={20} />
              ) : (
                <Menu size={20} />
              )}
            </button>

            <h1 className="text-base font-semibold text-slate-900">
              {pageTitle}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center bg-gray-50 rounded-lg px-3 py-1.5 border border-gray-200 focus-within:border-slate-300 focus-within:ring-1 focus-within:ring-slate-200 transition-all">
              <Search size={15} className="text-slate-400 mr-2" />

              <input
                type="text"
                placeholder="Search tickets..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="bg-transparent text-sm text-slate-700 placeholder:text-slate-400 outline-none w-48 lg:w-64"
              />
            </div>

            <button
              onClick={() => navigate('/tickets/new')}
              className="flex cursor-pointer items-center gap-2 px-3 py-1.5 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 active:bg-slate-950 transition-colors"
            >
              <PlusCircle size={15} />

              <span className="hidden sm:inline">
                Create Ticket
              </span>
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/20"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-64 h-full bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 h-14 border-b border-gray-100">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-900 text-white">
                <Headphones size={18} />
              </div>

              <span className="font-semibold text-slate-900 text-[15px]">
                SupportDesk
              </span>
            </div>

            <nav className="py-3 px-3 space-y-1">
              <button
                onClick={() => {
                  navigate('/');
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === '/'
                    ? 'bg-slate-100 text-slate-900'
                    : 'text-slate-500 hover:bg-gray-50'
                }`}
              >
                Dashboard
              </button>

              <button
                onClick={() => {
                  navigate('/tickets/new');
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === '/tickets/new'
                    ? 'bg-slate-100 text-slate-900'
                    : 'text-slate-500 hover:bg-gray-50'
                }`}
              >
                New Ticket
              </button>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}