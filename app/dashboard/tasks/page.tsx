"use client";

import Link from "next/link";
import ProtectedRoutes from "../../components/ProtectedRoutes";
import { useEffect, useState } from "react";
// import { headers } from "next/headers";



interface Task {
  _id: string,
  title: string,
  description: string,
  status: 'pending' | 'in-progress' | 'completed',
  priority: 'low' | 'medium' | 'high',
  dueDate?: string
}


export default function TasksPage() {

  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllTasks = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/tasks", {
          method: 'GET',
          credentials: 'include',    //tells browser to add cookies with the request
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Failed to load the tasks');
        };

        setTasks(data.tasks);

      } catch (error) {
        console.log("Error in the all tasks part", error)
      } finally {
        setLoading(false);
      }
    }
    fetchAllTasks();
  }, [])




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

            {loading ? (
              <p className="mt-4 text-slate-500">
                Loading tasks...
              </p>
            ) : tasks.length === 0 ? (
              <p className="mt-4 text-slate-500">
                No tasks to display yet.
              </p>
            ) : (
              <div className="mt-6 space-y-4">
                {tasks.map((task) => (
                  <div
                    key={task._id}
                    className="rounded-lg border border-slate-200 p-5"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-slate-800">
                        {task.title}
                      </h3>

                      <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700">
                        {task.status}
                      </span>
                    </div>

                    <p className="mt-2 text-slate-600">
                      {task.description}
                    </p>

                    <p className="mt-3 text-sm text-slate-500">
                      Priority: {task.priority}
                    </p>

                    {task.dueDate && (
                      <p className="mt-1 text-sm text-slate-500">
                        Due: {new Date(task.dueDate).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

        </div>
      </main>
    </ProtectedRoutes>
  );
}
