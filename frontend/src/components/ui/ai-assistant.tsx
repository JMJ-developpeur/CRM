import { useState } from "react";
import { Send, Loader } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface AIAssistantProps {
  contactName: string;
  contactInfo: {
    company?: string;
    jobTitle?: string;
    status?: string;
  };
}

export function AIAssistant({ contactName, contactInfo }: AIAssistantProps) {
  const [messages, setMessages] = useState<
    Array<{ role: "user" | "assistant"; content: string }>
  >([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSend() {
    if (!input.trim()) return;

    const userMessage = input;
    setInput("");

    // Add user message
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/ai/next-steps", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contact_name: contactName,
          company: contactInfo.company,
          job_title: contactInfo.jobTitle,
          status: contactInfo.status,
          question: userMessage,
        }),
      });

      if (!response.ok) throw new Error("Erreur API");

      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.response },
      ]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Erreur de connexion avec l'assistant IA.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="p-4">
      <div className="space-y-3">
        <div>
          <p className="text-sm font-semibold text-muted-foreground mb-2">
            Assistant IA
          </p>
          <p className="text-xs text-muted-foreground">
            Posez vos questions concernant les prochaines étapes avec{" "}
            {contactName}
          </p>
        </div>

        {/* Messages */}
        <div className="space-y-2 max-h-64 overflow-y-auto bg-muted/30 rounded-md p-3">
          {messages.length === 0 ? (
            <p className="text-xs text-muted-foreground text-center py-4">
              Aucun message. Posez une question pour commencer.
            </p>
          ) : (
            messages.map((msg, idx) => (
              <div
                key={idx}
                className={cn(
                  "text-xs rounded-md p-2",
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground ml-4"
                    : "bg-secondary text-secondary-foreground mr-4",
                )}
              >
                {msg.content}
              </div>
            ))
          )}
          {isLoading && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground mr-4">
              <Loader className="size-3 animate-spin" />
              Assistant réfléchit...
            </div>
          )}
        </div>

        {/* Input */}
        <div className="flex gap-2">
          <Input
            placeholder="Quelles sont les prochaines étapes ?"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            disabled={isLoading}
            className="text-xs"
          />
          <Button
            size="icon"
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="size-9"
          >
            <Send className="size-3" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
