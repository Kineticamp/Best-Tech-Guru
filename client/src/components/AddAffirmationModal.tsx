import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { CyberButton } from "./CyberButton";
import { useCreateAffirmation } from "@/hooks/use-affirmations";
import { Plus, Terminal } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function AddAffirmationModal() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const { mutate, isPending } = useCreateAffirmation();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    mutate({ text }, {
      onSuccess: () => {
        setOpen(false);
        setText("");
        toast({
          title: "PROTOCOL ACCEPTED",
          description: "New affirmation sequence injected into database.",
          className: "bg-black border-primary text-primary font-mono border-2",
        });
      },
      onError: (err) => {
        toast({
          title: "SYSTEM ERROR",
          description: err.message,
          variant: "destructive",
          className: "bg-black border-destructive text-destructive font-mono border-2",
        });
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors font-mono uppercase tracking-wider group">
          <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
          Inject New Data
        </button>
      </DialogTrigger>
      <DialogContent className="bg-black border-2 border-primary/50 text-foreground max-w-md p-0 overflow-hidden font-mono">
        <div className="bg-primary/10 p-4 border-b border-primary/20 flex items-center gap-2">
          <Terminal className="w-5 h-5 text-primary" />
          <DialogTitle className="text-primary font-display uppercase tracking-widest">
            System Injection
          </DialogTitle>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="space-y-2">
            <label className="text-xs uppercase text-primary/70 tracking-widest">
              Affirmation Protocol
            </label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="ENTER TRUTH SEQUENCE..."
              className="w-full h-32 bg-black border border-primary/30 p-4 text-primary placeholder:text-primary/20 focus:outline-none focus:border-primary focus:shadow-[0_0_15px_rgba(0,255,0,0.2)] transition-all resize-none font-mono"
            />
          </div>

          <div className="flex justify-end gap-3">
            <button 
              type="button"
              onClick={() => setOpen(false)}
              className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:underline"
            >
              ABORT
            </button>
            <CyberButton 
              type="submit" 
              isLoading={isPending}
              disabled={!text.trim()}
              className="px-6 py-2 text-sm"
            >
              UPLOAD
            </CyberButton>
          </div>
        </form>
        
        {/* Decorative scanline for modal */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-50" />
      </DialogContent>
    </Dialog>
  );
}
