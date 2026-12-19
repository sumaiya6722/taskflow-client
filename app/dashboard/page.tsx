"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { authClient } from "../../lib/auth-client";
import ProtectedRoutes from "../components/ProtectedRoutes";





export default function DashboardPage() {
  const router = useRouter();

  const { data: session } = authClient.useSession();

  const [logoutError, setLogoutError] = useState<string>("");

  // Get the logged-in user's name
  const userName = session?.user?.name || "User name";

  // Logout handler
  const handleLogout = async () => {
    try {
      setLogoutError("");
      const { error } = await authClient.signOut();

      if (error) {
        setLogoutError(error.message || "Logout failed.");
        return;
      }
      router.replace("/login");
    }
    catch (error: unknown) {
      if (error instanceof Error) {
        setLogoutError(error.message);
      }else{
        setLogoutError( "Something went wrong.")
      }
    }
  };

  return (
    <ProtectedRoutes>
      <div className="min-h-screen bg-slate-100">

        {/* HEADER */}
        <header className="flex items-center justify-between bg-white px-8 py-5 shadow-sm">
          <h1 className="text-2xl font-bold text-blue-600">
            TaskFlow
          </h1>

          <div className="flex items-center gap-5">
            <span className="text-slate-700">
              Hello, {userName}
            </span>

            <button
              onClick={handleLogout}
              className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
            >
              Log out
            </button>
          </div>
        </header>

        {logoutError && (
          <p className="px-8 pt-4 text-red-600">
            {logoutError}
          </p>
        )}

        <div className="flex min-h-[calc(100vh-72px)]">

          {/* SIDEBAR */}
          <aside className="w-64 bg-white p-6 shadow-sm">
            <nav className="flex flex-col gap-5">
              <Link href="/dashboard" className="font-medium text-blue-600">
                Dashboard
              </Link>

              <Link href="/dashboard/tasks" className="text-slate-600 hover:text-blue-600">
                My Tasks
              </Link>

              <Link href="/dashboard/tasks/new" className="text-slate-600 hover:text-blue-600">
                Create Task
              </Link>
            </nav>
          </aside>

          {/* MAIN CONTENT */}
          <main className="flex-1 p-8">

            <h2 className="text-3xl font-bold text-slate-800">
              Welcome, {userName}!
            </h2>

            <p className="mt-2 text-slate-600">
              Manage your tasks and stay productive.
            </p>

            {/* TASK SUMMARY */}
            <section className="mt-8 grid grid-cols-3 gap-6">

              <div className="rounded-xl bg-white p-6 shadow-sm">
                <h3 className="text-slate-500">Total Tasks</h3>
                <p className="mt-2 text-3xl font-bold">—</p>
              </div>

              <div className="rounded-xl bg-white p-6 shadow-sm">
                <h3 className="text-slate-500">Pending Tasks</h3>
                <p className="mt-2 text-3xl font-bold">—</p>
              </div>

              <div className="rounded-xl bg-white p-6 shadow-sm">
                <h3 className="text-slate-500">Completed Tasks</h3>
                <p className="mt-2 text-3xl font-bold">—</p>
              </div>

            </section>

            {/* TASK LIST */}
            <section className="mt-10 rounded-xl bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-slate-800">
                Recent Tasks
              </h3>

              <p className="mt-4 text-slate-500">
                Your tasks will appear here.
              </p>
            </section>

          </main>
        </div>
      </div>
    </ProtectedRoutes>
  );
}
