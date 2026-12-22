"use client";

import Link from "next/link";
import ProtectedRoutes from "../../components/ProtectedRoutes";



interface Task {
  _id:string,
  title:string,
  description:string,
  status: 'pending' | 'in-progress' | 'completed',
  priority: 'low' | 'medium' | 'high',
  dueDate?:string
}


export default function TasksPage() {
  return (
    <ProtectedRoutes>
      <main className="min-h-screen bg-slate-100 p-8">
        <div className="mx-auto max-w-6xl">

          {/* Page heading */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-800">
                My Tasks
              </h1>

              <p className="mt-2 text-slate-600">
                Organize and keep track of your work.
              </p>
            </div>

            <Link
              href="/dashboard/tasks/new"
              className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
            >
              + Create Task
            </Link>
          </div>

          {/* Task list */}
          <section className="mt-8 rounded-xl bg-white p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-800">
              All Tasks
            </h2>

            <p className="mt-4 text-slate-500">
              No tasks to display yet.
            </p>
          </section>

        </div>
      </main>
    </ProtectedRoutes>
  );
}
