import { useDroppable } from "@dnd-kit/core";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { KanbanCard } from "./KanbanCard";
import { statusLabels, STATUS_COLUMN_ACCENTS } from "@/lib/constants";
import type { Contact } from "@/lib/api";

export function KanbanColumn({
  status,
  contacts,
}: {
  status: string;
  contacts: Contact[];
}) {
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <div
      ref={setNodeRef}
      className={`flex flex-col w-72 shrink-0 rounded-lg border border-t-4 bg-muted/30 ${
        STATUS_COLUMN_ACCENTS[status] ?? ""
      } ${isOver ? "ring-2 ring-primary/50" : ""}`}
    >
      <div className="flex items-center justify-between px-3 py-2">
        <h3 className="text-sm font-semibold">
          {statusLabels[status] ?? status}
        </h3>
        <Badge variant="secondary" className="text-xs">
          {contacts.length}
        </Badge>
      </div>
      <ScrollArea className="flex-1 min-h-[200px]">
        <div className="flex flex-col gap-2 p-2">
          {contacts.map((contact) => (
            <KanbanCard key={contact.id} contact={contact} />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
