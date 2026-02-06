import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { contacts, type Contact } from "@/lib/api";
import { PIPELINE_STATUSES, statusColors, statusLabels } from "@/lib/constants";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ArrowLeft, ArrowRight, Trash2 } from "lucide-react";
import { RichNotesEditor } from "@/components/ui/rich-notes-editor";
import { AIAssistant } from "@/components/ui/ai-assistant";
import { ActivityTimeline, type HistoryEntry } from "@/components/ui/activity-timeline";

export function ContactDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [contact, setContact] = useState<Contact | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [company, setCompany] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState("new");
  const [revenue, setRevenue] = useState("");
  const [notes, setNotes] = useState("");
  const [notesDate, setNotesDate] = useState<string>("");
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    if (!id) return;
    contacts.get(Number(id)).then((c) => {
      setContact(c);
      setFirstName(c.first_name);
      setLastName(c.last_name);
      setCompany(c.company ?? "");
      setJobTitle(c.job_title ?? "");
      setEmail(c.email ?? "");
      setPhone(c.phone ?? "");
      setStatus(c.status);
      setRevenue(c.revenue?.toString() ?? "");
      setNotes(c.notes ?? "");
      setNotesDate(new Date().toLocaleDateString("fr-FR", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }));

      // Initialize history
      const initialHistory: HistoryEntry[] = [];
      initialHistory.push({
        id: "1",
        type: "status",
        title: "Statut initial défini",
        description: `Le contact ${c.first_name} ${c.last_name} a été créé avec le statut "${c.status}"`,
        timestamp: c.created_at,
      });

      if (c.notes) {
        initialHistory.push({
          id: "2",
          type: "note",
          title: "Notes ajoutées",
          description: c.notes.substring(0, 100),
          timestamp: c.updated_at,
        });
      }

      setHistory(initialHistory.sort((a, b) => 
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      ));

      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-muted-foreground">
        Chargement...
      </div>
    );
  }

  if (!contact) {
    return (
      <div className="flex items-center justify-center py-20 text-muted-foreground">
        Contact introuvable.
      </div>
    );
  }

  const initials = `${firstName[0] ?? ""}${lastName[0] ?? ""}`.toUpperCase();

  function handleNotesChange(newNotes: string) {
    setNotes(newNotes);
    const newDate = new Date().toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
    setNotesDate(newDate);

    // Add history entry for note change
    const newEntry: HistoryEntry = {
      id: `note-${Date.now()}`,
      type: "note",
      title: "Notes modifiées",
      description: newNotes.substring(0, 100),
      timestamp: new Date().toISOString(),
    };
    setHistory((prev) => [newEntry, ...prev]);
  }

  function handleStatusChange(newStatus: string) {
    setStatus(newStatus);
    
    // Add history entry for status change
    const newEntry: HistoryEntry = {
      id: `status-${Date.now()}`,
      type: "status",
      title: "Statut modifié",
      description: `Passage à "${statusLabels[newStatus as keyof typeof statusLabels]}"`,
      timestamp: new Date().toISOString(),
    };
    setHistory((prev) => [newEntry, ...prev]);
  }

  async function handleSave() {
    if (!id) return;
    setSaving(true);
    try {
      await contacts.update(Number(id), {
        first_name: firstName,
        last_name: lastName,
        company: company || undefined,
        job_title: jobTitle || undefined,
        email: email || undefined,
        phone: phone || undefined,
        status,
        revenue: revenue ? parseFloat(revenue) : undefined,
        notes: notes || undefined,
      });
      navigate(-1);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!id) return;
    await contacts.delete(Number(id));
    navigate("/contacts");
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="size-5" />
        </Button>
        <h1 className="text-xl font-semibold">
          {firstName} {lastName}
        </h1>
      </div>

      {/* Avatar */}
      <div className="flex justify-center">
        <Avatar className="h-20 w-20">
          <AvatarFallback className="text-2xl">{initials}</AvatarFallback>
        </Avatar>
      </div>

      {/* Informations */}
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Informations
        </p>
        <Card className="py-4">
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="firstName">Pr&eacute;nom</Label>
              <Input
                id="firstName"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="lastName">Nom</Label>
              <Input
                id="lastName"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="company">Entreprise</Label>
              <Input
                id="company"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="jobTitle">Poste</Label>
              <Input
                id="jobTitle"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="revenue">Chiffre d'affaires</Label>
              <Input
                id="revenue"
                type="number"
                step="0.01"
                placeholder="0,00"
                value={revenue}
                onChange={(e) => setRevenue(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Coordonnées */}
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Coordonn&eacute;es
        </p>
        <Card className="py-4">
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="phone">T&eacute;l&eacute;phone</Label>
              <Input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Statut */}
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Statut actuel
        </p>
        <Card className="py-4">
          <CardContent className="flex flex-wrap gap-2">
            {PIPELINE_STATUSES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => handleStatusChange(s)}
                className={`rounded-full px-3 py-1 text-sm font-medium transition-all ${
                  statusColors[s]
                } ${
                  status === s
                    ? "ring-2 ring-offset-2 ring-current"
                    : "opacity-50 hover:opacity-75"
                }`}
              >
                {statusLabels[s]}
              </button>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Notes */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Notes
          </p>
          {notesDate && (
            <p className="text-xs text-muted-foreground">
              Modifiée le {notesDate}
            </p>
          )}
        </div>
        <Card className="py-4">
          <CardContent>
            <RichNotesEditor
              value={notes}
              onChange={handleNotesChange}
              placeholder="Ajouter des notes..."
            />
          </CardContent>
        </Card>
      </div>

      {/* AI Assistant */}
      <AIAssistant
        contactName={`${firstName} ${lastName}`}
        contactInfo={{
          company: company || undefined,
          jobTitle: jobTitle || undefined,
          status: status,
        }}
      />

      {/* Activity History */}
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Historique d'activité
        </p>
        <ActivityTimeline entries={history} />
      </div>

      {/* Actions */}
      <div className="space-y-3 pb-8">
        <Button
          className="w-full"
          size="lg"
          onClick={handleSave}
          disabled={saving || !firstName || !lastName}
        >
          {saving ? "Sauvegarde..." : "Sauvegarder le contact"}
          {!saving && <ArrowRight className="size-4" />}
        </Button>
        <Button
          variant="outline"
          className="w-full text-destructive hover:text-destructive"
          size="lg"
          onClick={handleDelete}
        >
          <Trash2 className="size-4" />
          Supprimer le contact
        </Button>
      </div>
    </div>
  );
}
