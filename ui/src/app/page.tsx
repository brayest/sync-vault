"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/layout/header";
import { StatsCard } from "@/components/dashboard/stats-card";
import { RecentSyncs } from "@/components/dashboard/recent-syncs";
import { SyncForm } from "@/components/dashboard/sync-form";
import { Users, CheckCircle2, XCircle, Clock } from "lucide-react";

interface SyncRecord {
  id: number;
  name: string;
  description: string | null;
  created_at: string;
  status?: "synced" | "pending" | "failed";
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export default function Dashboard() {
  const [syncs, setSyncs] = useState<SyncRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSyncs = async () => {
    try {
      const response = await fetch(`${API_URL}/items`);
      if (!response.ok) throw new Error("Failed to fetch sync records");
      const data = await response.json();
      // Add random status for demo purposes
      const syncsWithStatus = data.items.map((item: SyncRecord) => ({
        ...item,
        status: Math.random() > 0.1 ? "synced" : "failed",
      }));
      setSyncs(syncsWithStatus);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Connection failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSyncs();
    // Poll every 10 seconds
    const interval = setInterval(fetchSyncs, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleSync = async (name: string, description: string) => {
    try {
      const response = await fetch(`${API_URL}/items`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, description: description || null }),
      });
      if (!response.ok) throw new Error("Sync failed");
      fetchSyncs();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sync failed");
    }
  };

  const totalUsers = syncs.length;
  const syncedUsers = syncs.filter((s) => s.status === "synced").length;
  const failedUsers = syncs.filter((s) => s.status === "failed").length;

  return (
    <div className="min-h-screen">
      <Header
        title="Dashboard"
        description="Monitor user synchronization across systems"
      />

      <div className="p-6 space-y-6">
        {error && (
          <div className="bg-error/10 border border-error/20 text-error rounded-lg px-4 py-3 text-sm">
            {error}
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatsCard
            title="Total Users"
            value={loading ? "—" : totalUsers}
            icon={Users}
            variant="default"
          />
          <StatsCard
            title="Synced"
            value={loading ? "—" : syncedUsers}
            icon={CheckCircle2}
            variant="success"
          />
          <StatsCard
            title="Failed"
            value={loading ? "—" : failedUsers}
            icon={XCircle}
            variant="error"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <RecentSyncs syncs={syncs.slice(0, 10)} />
          </div>
          <div>
            <SyncForm onSync={handleSync} />
          </div>
        </div>
      </div>
    </div>
  );
}
