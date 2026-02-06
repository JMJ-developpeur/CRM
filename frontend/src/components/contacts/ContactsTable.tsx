import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import type { Contact } from "@/lib/api";
import { statusColors, statusLabels } from "@/lib/constants";

export function ContactsTable({ contacts }: { contacts: Contact[] }) {
  const navigate = useNavigate();

  return (
    <div className="rounded-md border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nom</TableHead>
            <TableHead>Entreprise</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead>Ajouté le</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {contacts.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                Aucun contact pour le moment.
              </TableCell>
            </TableRow>
          ) : (
            contacts.map((contact) => (
              <TableRow
                key={contact.id}
                className="cursor-pointer hover:bg-muted/50"
                onClick={() => navigate(`/contacts/${contact.id}`)}
              >
                <TableCell className="font-medium">
                  {contact.first_name} {contact.last_name}
                </TableCell>
                <TableCell>{contact.company || "—"}</TableCell>
                <TableCell className="text-muted-foreground">
                  {contact.email || "—"}
                </TableCell>
                <TableCell>
                  <Badge
                    variant="secondary"
                    className={statusColors[contact.status] || ""}
                  >
                    {statusLabels[contact.status] || contact.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {new Date(contact.created_at).toLocaleDateString("fr-CH")}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
