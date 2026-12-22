'use client';
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";





export default function Home() {

  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  useEffect(() => {
    if (!isPending && session?.user) {
      router.replace('/dashboard');
      return
    }
  }, [session, isPending, router]);

  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg text-slate-600">
          Checking your session...
        </p>
      </div>
    );
  }




  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-100 px-6">
      <div className="max-w-2xl text-center">

        <h1 className="text-5xl font-bold text-indigo-600">
          TaskFlow.
        </h1>

        <h2 className="mt-6 text-3xl font-bold text-slate-800">
          Plan smarter. Get things done.
        </h2>

        <p className="mt-4 text-lg leading-relaxed text-slate-600">
          Organize your work, manage your tasks, and stay productive
          every day with TaskFlow.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/login"
            className="rounded-xl bg-indigo-600 px-8 py-3 font-semibold text-white transition hover:bg-indigo-700"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="rounded-xl border border-indigo-600 px-8 py-3 font-semibold text-indigo-600 transition hover:bg-indigo-50"
          >
            Register
          </Link>
        </div>

      </div>
    </main>
  );
}
