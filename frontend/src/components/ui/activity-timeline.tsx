import { Card } from "@/components/ui/card";
import { MessageCircle, Phone, Mail, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface HistoryEntry {
  id: string;
  type: "note" | "call" | "email" | "status";
  title: string;
  description?: string;
  timestamp: string;
  icon?: typeof MessageCircle;
}

interface ActivityTimelineProps {
  entries: HistoryEntry[];
  isEmpty?: boolean;
}

const typeConfig = {
  note: {
    icon: MessageCircle,
    color: "bg-blue-500/10 text-blue-600",
    label: "Note ajoutée",
  },
  call: {
    icon: Phone,
    color: "bg-green-500/10 text-green-600",
    label: "Appel",
  },
  email: {
    icon: Mail,
    color: "bg-purple-500/10 text-purple-600",
    label: "Email",
  },
  status: {
    icon: CheckCircle2,
    color: "bg-orange-500/10 text-orange-600",
    label: "Statut modifié",
  },
};

function formatTimeAgo(date: string): string {
  const now = new Date();
  const then = new Date(date);
  const seconds = Math.floor((now.getTime() - then.getTime()) / 1000);

  if (seconds < 60) return "à l'instant";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `il y a ${minutes}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `il y a ${hours}h`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `il y a ${days}j`;
  const weeks = Math.floor(days / 7);
  if (weeks < 4) return `il y a ${weeks}w`;

  return then.toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function ActivityTimeline({
  entries,
  isEmpty = false,
}: ActivityTimelineProps) {
  if (isEmpty || entries.length === 0) {
    return (
      <Card className="p-6">
        <p className="text-center text-sm text-muted-foreground">
          Aucune activité pour le moment.
        </p>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="space-y-6">
        {entries.map((entry, index) => {
          const config = typeConfig[entry.type];
          const Icon = config.icon;
          const isLast = index === entries.length - 1;

          return (
            <div key={entry.id} className="flex gap-4">
              {/* Timeline line */}
              <div className="flex flex-col items-center">
                <div className={cn("p-2 rounded-full", config.color)}>
                  <Icon className="size-4" />
                </div>
                {!isLast && (
                  <div className="w-0.5 h-12 bg-border my-2" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 pt-1">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-medium text-sm">{entry.title}</p>
                  <p className="text-xs text-muted-foreground flex-shrink-0">
                    {formatTimeAgo(entry.timestamp)}
                  </p>
                </div>
                {entry.description && (
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                    {entry.description}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
