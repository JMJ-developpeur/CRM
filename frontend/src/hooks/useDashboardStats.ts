import { useMemo } from "react";
import type { Contact } from "@/lib/api";
import { PIPELINE_STATUSES, statusLabels } from "@/lib/constants";

const CHART_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

const MONTH_LABELS = [
  "Janv", "Fév", "Mars", "Avr", "Mai", "Juin",
  "Juil", "Août", "Sept", "Oct", "Nov", "Déc",
];

export function useDashboardStats(contacts: Contact[]) {
  return useMemo(() => {
    const totalContacts = contacts.length;
    const wonDeals = contacts.filter((c) => c.status === "won").length;
    const conversionRate = totalContacts > 0
      ? Math.round((wonDeals / totalContacts) * 100)
      : 0;

    // Total revenue from won deals
    const totalRevenue = contacts
      .filter((c) => c.status === "won")
      .reduce((sum, c) => sum + (c.revenue ?? 0), 0);

    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const newThisMonth = contacts.filter(
      (c) => new Date(c.created_at) >= startOfMonth
    ).length;

    // Pipeline data (excluding "lost" for the funnel)
    const funnelStatuses = PIPELINE_STATUSES.filter((s) => s !== "lost");
    const pipelineData = funnelStatuses.map((status, i) => ({
      status,
      label: statusLabels[status] || status,
      count: contacts.filter((c) => c.status === status).length,
      fill: CHART_COLORS[i % CHART_COLORS.length],
    }));

    // Activity by month (last 6 months)
    const activityData: { month: string; count: number }[] = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const count = contacts.filter((c) => {
        const created = new Date(c.created_at);
        return (
          created.getFullYear() === d.getFullYear() &&
          created.getMonth() === d.getMonth()
        );
      }).length;
      activityData.push({ month: MONTH_LABELS[d.getMonth()], count });
    }

    // Status distribution (all statuses)
    const statusDistribution = PIPELINE_STATUSES.map((status, i) => ({
      name: statusLabels[status] || status,
      value: contacts.filter((c) => c.status === status).length,
      fill: CHART_COLORS[i % CHART_COLORS.length],
    })).filter((d) => d.value > 0);

    // Top companies
    const companyMap = new Map<string, { total: number; won: number }>();
    for (const c of contacts) {
      const company = c.company || "Sans entreprise";
      const entry = companyMap.get(company) || { total: 0, won: 0 };
      entry.total++;
      if (c.status === "won") entry.won++;
      companyMap.set(company, entry);
    }
    const topCompanies = Array.from(companyMap.entries())
      .map(([company, data]) => ({ company, ...data }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 5);

    // Recent contacts (last 5 updated)
    const recentContacts = [...contacts]
      .sort(
        (a, b) =>
          new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
      )
      .slice(0, 5);

    return {
      totalContacts,
      wonDeals,
      conversionRate,
      totalRevenue,
      newThisMonth,
      pipelineData,
      activityData,
      statusDistribution,
      topCompanies,
      recentContacts,
    };
  }, [contacts]);
}
