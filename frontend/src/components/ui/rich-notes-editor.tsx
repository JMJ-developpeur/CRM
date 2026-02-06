import { useCallback, useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Placeholder from "@tiptap/extension-placeholder";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Mic,
  MicOff,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useSpeechToText } from "@/hooks/useSpeechToText";
import { cn } from "@/lib/utils";

interface RichNotesEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

/** Convert plain text (legacy notes) to simple HTML paragraphs */
function plainTextToHtml(text: string): string {
  if (!text) return "";
  // Already contains HTML tags → return as-is
  if (/<[a-z][\s\S]*>/i.test(text)) return text;
  // Convert newlines to paragraphs
  return text
    .split(/\n/)
    .map((line) => `<p>${line || "<br>"}</p>`)
    .join("");
}

/** Normalize empty editor output to empty string */
function normalizeHtml(html: string): string {
  if (!html) return "";
  const stripped = html.replace(/<[^>]*>/g, "").trim();
  return stripped === "" ? "" : html;
}

export function RichNotesEditor({
  value,
  onChange,
  placeholder = "Ajouter des notes...",
  className,
}: RichNotesEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Placeholder.configure({ placeholder }),
    ],
    content: plainTextToHtml(value),
    onUpdate: ({ editor }) => {
      onChange(normalizeHtml(editor.getHTML()));
    },
  });

  // Sync external value changes (e.g. when contact loads)
  useEffect(() => {
    if (!editor) return;
    const current = normalizeHtml(editor.getHTML());
    const incoming = plainTextToHtml(value);
    if (current !== incoming) {
      editor.commands.setContent(incoming, false);
    }
  }, [value, editor]);

  const handleTranscript = useCallback(
    (transcript: string) => {
      if (!editor) return;
      editor.chain().focus().insertContent(transcript + " ").run();
    },
    [editor],
  );

  const { isListening, isSupported, start, stop, error } = useSpeechToText({
    onResult: handleTranscript,
  });

  if (!editor) return null;

  return (
    <div
      className={cn(
        "rounded-md border border-input bg-background",
        className,
      )}
    >
      {/* Toolbar */}
      <div className="flex items-center gap-0.5 border-b px-1.5 py-1">
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={cn(editor.isActive("bold") && "bg-accent")}
          title="Gras"
        >
          <Bold />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={cn(editor.isActive("italic") && "bg-accent")}
          title="Italique"
        >
          <Italic />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={cn(editor.isActive("underline") && "bg-accent")}
          title="Souligné"
        >
          <UnderlineIcon />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
          className={cn(
            editor.isActive("heading", { level: 2 }) && "bg-accent",
          )}
          title="Titre 2"
        >
          <Heading2 />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 3 }).run()
          }
          className={cn(
            editor.isActive("heading", { level: 3 }) && "bg-accent",
          )}
          title="Titre 3"
        >
          <Heading3 />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={cn(editor.isActive("bulletList") && "bg-accent")}
          title="Liste à puces"
        >
          <List />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={cn(editor.isActive("orderedList") && "bg-accent")}
          title="Liste numérotée"
        >
          <ListOrdered />
        </Button>

        {isSupported && (
          <>
            <Separator orientation="vertical" className="mx-1 h-4" />
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              onClick={isListening ? stop : start}
              className={cn(isListening && "text-destructive animate-pulse")}
              title={isListening ? "Arrêter la dictée" : "Dicter"}
            >
              {isListening ? <MicOff /> : <Mic />}
            </Button>
            {isListening && (
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                onClick={stop}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                title="Arrêter l'enregistrement"
              >
                <MicOff />
              </Button>
            )}
          </>
        )}
      </div>

      {error && (
        <div className="px-2 py-1 text-xs text-destructive bg-destructive/10">
          {error}
        </div>
      )}

      {/* Editor content */}
      <EditorContent editor={editor} />
    </div>
  );
}
