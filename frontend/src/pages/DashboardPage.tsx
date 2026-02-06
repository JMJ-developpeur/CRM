import { useState, useEffect, useCallback } from "react";
import { contacts as contactsApi, type Contact, type User } from "@/lib/api";
import { statusLabels } from "@/lib/constants";
import { useDashboardStats } from "@/hooks/useDashboardStats";
import { KpiCards } from "@/components/dashboard/KpiCards";
import { PipelineFunnel } from "@/components/dashboard/PipelineFunnel";
import { ActivityOverTime } from "@/components/dashboard/ActivityOverTime";
import { StatusDistribution } from "@/components/dashboard/StatusDistribution";
import { TopCompanies } from "@/components/dashboard/TopCompanies";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { ContactListSheet } from "@/components/dashboard/ContactListSheet";

interface SheetState {
  open: boolean;
  title: string;
  contacts: Contact[];
}

export function DashboardPage({ user }: { user: User }) {
  const [contactList, setContactList] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [sheet, setSheet] = useState<SheetState>({
    open: false,
    title: "",
    contacts: [],
  });

  const fetchContacts = useCallback(async () => {
    try {
      const data = await contactsApi.list();
      setContactList(data);
    } catch (err) {
      console.error("Erreur chargement contacts:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  const stats = useDashboardStats(contactList);

  const openSheet = (title: string, filtered: Contact[]) => {
    setSheet({ open: true, title, contacts: filtered });
  };

  // Reverse lookup: label → status key
  const labelToStatus = Object.fromEntries(
    Object.entries(statusLabels).map(([k, v]) => [v, k])
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12 text-muted-foreground">
        Chargement...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">
          Bonjour, {user.name.split(" ")[0]} !
        </h1>
        <p className="text-muted-foreground">
          Voici un aperçu de ton pipeline.
        </p>
      </div>

      <KpiCards
        totalContacts={stats.totalContacts}
        wonDeals={stats.wonDeals}
        conversionRate={stats.conversionRate}
        totalRevenue={stats.totalRevenue}
        newThisMonth={stats.newThisMonth}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <PipelineFunnel
          data={stats.pipelineData}
          onBarClick={(status) => {
            const label = statusLabels[status] ?? status;
            openSheet(
              `Contacts — ${label}`,
              contactList.filter((c) => c.status === status)
            );
          }}
        />
        <ActivityOverTime
          data={stats.activityData}
          onPointClick={(monthIndex) => {
            const monthData = stats.activityData[monthIndex];
            if (!monthData) return;
            // Reconstruct the actual year/month from the index
            const now = new Date();
            const offset = 5 - monthIndex; // activityData has 6 entries (index 0 = 5 months ago)
            const targetDate = new Date(now.getFullYear(), now.getMonth() - offset, 1);
            const filtered = contactList.filter((c) => {
              const d = new Date(c.created_at);
              return (
                d.getFullYear() === targetDate.getFullYear() &&
                d.getMonth() === targetDate.getMonth()
              );
            });
            openSheet(`Contacts — ${monthData.month}`, filtered);
          }}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <StatusDistribution
            data={stats.statusDistribution}
            total={stats.totalContacts}
            onSliceClick={(statusName) => {
              const statusKey = labelToStatus[statusName] ?? statusName;
              openSheet(
                `Contacts — ${statusName}`,
                contactList.filter((c) => c.status === statusKey)
              );
            }}
          />
        </div>
        <div className="lg:col-span-3">
          <TopCompanies
            data={stats.topCompanies}
            onCompanyClick={(company) => {
              openSheet(
                `Contacts — ${company}`,
                contactList.filter(
                  (c) => (c.company || "Sans entreprise") === company
                )
              );
            }}
          />
        </div>
      </div>

      <RecentActivity contacts={stats.recentContacts} />

      <ContactListSheet
        open={sheet.open}
        onOpenChange={(open) => setSheet((s) => ({ ...s, open }))}
        title={sheet.title}
        contacts={sheet.contacts}
      />
    </div>
  );
}
