import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent-300 to-brand-200 bg-fixed text-gray-900 flex">
      {/* Sidebar */}
      <aside className="hidden md:flex w-64 flex-col border-r bg-white/90 backdrop-blur-sm">
        <div className="h-16 flex items-center gap-2 px-4 border-b">
          <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-accent-500 to-brand-500 grid place-items-center text-white font-bold">
            V
          </div>
          <Link to="/dashboard" className="text-lg font-semibold">
            VetCare+
          </Link>
        </div>

        <nav className="p-3 space-y-1">
          <Link
            to="/dashboard"
            className="block px-3 py-2 rounded-lg hover:bg-gray-100"
          >
            Dashboard
          </Link>
          <Link
            to="/pets"
            className="block px-3 py-2 rounded-lg hover:bg-gray-100"
          >
            Pets
          </Link>
          <Link
            to="/vets"
            className="block px-3 py-2 rounded-lg hover:bg-gray-100"
          >
            Vets
          </Link>
          {/* Only show Owners + Health if NOT OWNER */}
          {user?.role !== "OWNER" && (
            <>
              <Link
                to="/owners"
                className="block px-3 py-2 rounded-lg hover:bg-gray-100"
              >
                Owners
              </Link>
              <Link
                to="/health"
                className="block px-3 py-2 rounded-lg hover:bg-gray-100"
              >
                Health
              </Link>
            </>
          )}
          <Link
            to="/appointments"
            className="block px-3 py-2 rounded-lg hover:bg-gray-100"
          >
            Appointments
          </Link>
          <Link
            to="/invoices"
            className="block px-3 py-2 rounded-lg hover:bg-gray-100"
          >
            Invoices
          </Link>
          <Link
            to="/settings"
            className="block px-3 py-2 rounded-lg hover:bg-gray-100"
          >
            Settings
          </Link>
        </nav>
      </aside>

      {/* Main column */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="h-16 bg-white/90 backdrop-blur-sm border-b flex items-center justify-between px-4">
          {/* Search (left) */}
          <div className="relative flex-1 max-w-xl">
            <input
              placeholder="Search…"
              className="w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-brand-400"
            />
          </div>

          {/* Right side */}
          <div className="ml-4 flex items-center gap-4">
            <span className="text-sm font-medium bg-gray-100 px-3 py-1 rounded-full">
              {user?.role}
            </span>
            <button
              onClick={logout}
              className="px-3 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}