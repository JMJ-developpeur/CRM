import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { statusColors, statusLabels } from "@/lib/constants";
import type { Contact } from "@/lib/api";

interface RecentActivityProps {
  contacts: Contact[];
}

function getInitials(firstName: string, lastName: string) {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

export function RecentActivity({ contacts }: RecentActivityProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Activité récente</CardTitle>
        <CardDescription>Derniers contacts mis à jour</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {contacts.map((contact) => (
            <div
              key={contact.id}
              className="flex items-center gap-3"
            >
              <Avatar>
                <AvatarFallback>
                  {getInitials(contact.first_name, contact.last_name)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                  {contact.first_name} {contact.last_name}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {contact.company || "Sans entreprise"}
                </p>
              </div>
              <Badge
                variant="secondary"
                className={statusColors[contact.status] || ""}
              >
                {statusLabels[contact.status] || contact.status}
              </Badge>
            </div>
          ))}
          {contacts.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">
              Aucune activité récente
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
