import { useDraggable } from "@dnd-kit/core";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { Contact } from "@/lib/api";

export function KanbanCard({ contact }: { contact: Contact }) {
  const navigate = useNavigate();
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({ id: contact.id });

  const style = transform
    ? {
        transform: `translate(${transform.x}px, ${transform.y}px)`,
      }
    : undefined;

  const initials = `${contact.first_name[0] ?? ""}${contact.last_name[0] ?? ""}`.toUpperCase();

  return (
    <Card
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`p-3 cursor-grab active:cursor-grabbing shadow-sm ${
        isDragging ? "opacity-50" : ""
      }`}
    >
      <div className="flex items-start gap-3">
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarFallback className="text-xs">{initials}</AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p
            className="text-sm font-medium truncate cursor-pointer hover:underline"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => navigate(`/contacts/${contact.id}`)}
          >
            {contact.first_name} {contact.last_name}
          </p>
          {contact.company && (
            <p className="text-xs text-muted-foreground truncate">
              {contact.company}
            </p>
          )}
          {contact.job_title && (
            <p className="text-xs text-muted-foreground truncate">
              {contact.job_title}
            </p>
          )}
          {contact.email && (
            <p className="text-xs text-muted-foreground truncate">
              {contact.email}
            </p>
          )}
        </div>
      </div>
    </Card>
  );
}
