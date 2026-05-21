"use client";

import { useEffect, useState } from "react";
import { signIn, signOut, useSession } from "next-auth/react";

export default function Home() {
  const { data: session, status } = useSession();

  const [suite, setSuite] = useState("all");
  const [runs, setRuns] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  async function runTests() {
    setLoading(true);

    await fetch("/api/run-tests-from-external-site", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ suite }),
    });

    setLoading(false);

    fetchRuns();
  }

  async function fetchRuns() {
    const response = await fetch("/api/workflow-status");

    const data = await response.json();

    setRuns(data.workflow_runs || []);
  }

  useEffect(() => {
    if (session) {
      fetchRuns();

      const interval = setInterval(fetchRuns, 5000);

      return () => clearInterval(interval);
    }
  }, [session]);

  if (status === "loading") {
    return <main className="p-10">Loading...</main>;
  }

  if (!session) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <button
          onClick={() => signIn("github")}
          className="bg-black text-white px-6 py-3 rounded"
        >
          Login with GitHub
        </button>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-10">
      <div className="flex justify-between mb-8">
        <h1 className="text-4xl font-bold">Booking App Test Dashboard</h1>

        <button onClick={() => signOut()} className="border px-4 py-2 rounded">
          Logout
        </button>
      </div>

      <div className="flex gap-4 mb-8">
        <select
          value={suite}
          onChange={(e) => setSuite(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="all">All Tests</option>
          <option value="smoke">Smoke</option>
          <option value="api">API</option>
          <option value="ui">UI</option>
          <option value="hybrid">Hybrid</option>
        </select>

        <button
          onClick={runTests}
          disabled={loading}
          className="bg-black text-white px-4 py-2 rounded"
        >
          {loading ? "Running..." : "Run Tests"}
        </button>
      </div>

      <div className="space-y-4">
        {runs.slice(0, 10).map((run) => (
          <div key={run.id} className="border p-4 rounded">
            <div>
              <strong>Status:</strong> {run.status}
            </div>

            <div>
              <strong>Conclusion:</strong> {run.conclusion || "In Progress"}
            </div>

            <div>
              <strong>Branch:</strong> {run.head_branch}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
