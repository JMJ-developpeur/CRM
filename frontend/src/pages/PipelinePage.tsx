import { useState, useEffect, useCallback, useMemo } from "react";
import { Search, X } from "lucide-react";
import { contacts as contactsApi, type Contact } from "@/lib/api";
import { Input } from "@/components/ui/input";
import { KanbanBoard } from "@/components/pipeline/KanbanBoard";

function stripHtml(str: string): string {
  return str.replace(/<[^>]*>/g, "");
}

function normalize(str: string) {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function matchesQuery(contact: Contact, query: string): boolean {
  const q = normalize(query);
  const fields = [
    contact.first_name,
    contact.last_name,
    `${contact.first_name} ${contact.last_name}`,
    contact.company,
    contact.email,
    contact.job_title,
    contact.notes ? stripHtml(contact.notes) : contact.notes,
  ];
  return fields.some((f) => f && normalize(f).includes(q));
}

export function PipelinePage() {
  const [contactList, setContactList] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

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

  const filtered = useMemo(() => {
    const q = search.trim();
    if (!q) return contactList;
    return contactList.filter((c) => matchesQuery(c, q));
  }, [contactList, search]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12 text-muted-foreground">
        Chargement...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Pipeline</h1>
          <p className="text-muted-foreground">
            {search.trim()
              ? `${filtered.length} résultat${filtered.length > 1 ? "s" : ""} sur ${contactList.length} contact${contactList.length > 1 ? "s" : ""}`
              : `${contactList.length} contact${contactList.length > 1 ? "s" : ""} dans le pipeline`}
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Rechercher nom, entreprise, email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-9"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
      <KanbanBoard contacts={filtered} onContactUpdated={fetchContacts} />
    </div>
  );
}
