import { useState, useMemo, useCallback } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragStartEvent,
  type DragEndEvent,
} from "@dnd-kit/core";
import { KanbanColumn } from "./KanbanColumn";
import { KanbanCard } from "./KanbanCard";
import { PIPELINE_STATUSES } from "@/lib/constants";
import { contacts as contactsApi, type Contact } from "@/lib/api";

export function KanbanBoard({
  contacts,
  onContactUpdated,
}: {
  contacts: Contact[];
  onContactUpdated: () => void;
}) {
  const [localContacts, setLocalContacts] = useState(contacts);
  const [activeContact, setActiveContact] = useState<Contact | null>(null);

  // Sync when parent data changes
  useMemo(() => {
    setLocalContacts(contacts);
  }, [contacts]);

  const grouped = useMemo(() => {
    const map: Record<string, Contact[]> = {};
    for (const status of PIPELINE_STATUSES) {
      map[status] = [];
    }
    for (const contact of localContacts) {
      if (map[contact.status]) {
        map[contact.status].push(contact);
      }
    }
    return map;
  }, [localContacts]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 250, tolerance: 5 },
    })
  );

  const handleDragStart = useCallback(
    (event: DragStartEvent) => {
      const contact = localContacts.find((c) => c.id === event.active.id);
      setActiveContact(contact ?? null);
    },
    [localContacts]
  );

  const handleDragEnd = useCallback(
    async (event: DragEndEvent) => {
      setActiveContact(null);

      const { active, over } = event;
      if (!over) return;

      const contactId = active.id as number;
      const newStatus = over.id as string;

      const contact = localContacts.find((c) => c.id === contactId);
      if (!contact || contact.status === newStatus) return;

      const oldStatus = contact.status;

      // Optimistic update
      setLocalContacts((prev) =>
        prev.map((c) => (c.id === contactId ? { ...c, status: newStatus } : c))
      );

      try {
        await contactsApi.update(contactId, { status: newStatus });
        onContactUpdated();
      } catch {
        // Revert on failure
        setLocalContacts((prev) =>
          prev.map((c) =>
            c.id === contactId ? { ...c, status: oldStatus } : c
          )
        );
      }
    },
    [localContacts, onContactUpdated]
  );

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-4 overflow-x-auto pb-4">
        {PIPELINE_STATUSES.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            contacts={grouped[status]}
          />
        ))}
      </div>
      <DragOverlay>
        {activeContact ? <KanbanCard contact={activeContact} /> : null}
      </DragOverlay>
    </DndContext>
  );
}
