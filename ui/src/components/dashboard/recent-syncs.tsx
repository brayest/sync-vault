"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { formatRelativeTime } from "@/lib/utils";
import { CheckCircle2, XCircle, Clock } from "lucide-react";

interface SyncRecord {
  id: number;
  name: string;
  description: string | null;
  created_at: string;
  status?: "synced" | "pending" | "failed";
}

interface RecentSyncsProps {
  syncs: SyncRecord[];
}

const statusConfig = {
  synced: {
    label: "Synced",
    variant: "success" as const,
    icon: CheckCircle2,
  },
  pending: {
    label: "Pending",
    variant: "warning" as const,
    icon: Clock,
  },
  failed: {
    label: "Failed",
    variant: "error" as const,
    icon: XCircle,
  },
};

export function RecentSyncs({ syncs }: RecentSyncsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Sync Activity</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-left text-sm text-muted">
                <th className="px-6 py-3 font-medium">User</th>
                <th className="px-6 py-3 font-medium">Details</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {syncs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-muted">
                    No sync records yet
                  </td>
                </tr>
              ) : (
                syncs.map((sync) => {
                  const status = sync.status || "synced";
                  const config = statusConfig[status];
                  const StatusIcon = config.icon;

                  return (
                    <tr key={sync.id} className="hover:bg-slate-800/50 transition-colors">
                      <td className="px-6 py-4">
                        <span className="font-medium text-slate-200">{sync.name}</span>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted">
                        {sync.description || "—"}
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant={config.variant}>
                          <StatusIcon className="h-3 w-3" />
                          {config.label}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted">
                        {formatRelativeTime(sync.created_at)}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
