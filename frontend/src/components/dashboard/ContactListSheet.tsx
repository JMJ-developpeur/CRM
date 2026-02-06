import { useNavigate } from "react-router-dom";
import type { Contact } from "@/lib/api";
import { statusLabels, statusColors } from "@/lib/constants";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface ContactListSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  contacts: Contact[];
}

export function ContactListSheet({
  open,
  onOpenChange,
  title,
  contacts,
}: ContactListSheetProps) {
  const navigate = useNavigate();

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="flex flex-col">
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>
            {contacts.length} contact{contacts.length > 1 ? "s" : ""}
          </SheetDescription>
        </SheetHeader>

        <ScrollArea className="flex-1 -mx-4 px-4">
          <div className="space-y-1">
            {contacts.map((contact) => {
              const initials =
                (contact.first_name?.[0] ?? "") +
                (contact.last_name?.[0] ?? "");

              return (
                <button
                  key={contact.id}
                  onClick={() => {
                    onOpenChange(false);
                    navigate(`/contacts/${contact.id}`);
                  }}
                  className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left transition-colors hover:bg-muted"
                >
                  <Avatar className="h-8 w-8 shrink-0">
                    <AvatarFallback className="text-xs">
                      {initials.toUpperCase()}
                    </AvatarFallback>
                  </Avatar>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {contact.first_name} {contact.last_name}
                    </p>
                    {contact.company && (
                      <p className="truncate text-xs text-muted-foreground">
                        {contact.company}
                      </p>
                    )}
                  </div>

                  <Badge
                    variant="secondary"
                    className={statusColors[contact.status] ?? ""}
                  >
                    {statusLabels[contact.status] ?? contact.status}
                  </Badge>
                </button>
              );
            })}

            {contacts.length === 0 && (
              <p className="py-8 text-center text-sm text-muted-foreground">
                Aucun contact
              </p>
            )}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
