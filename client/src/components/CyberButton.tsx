import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface CyberButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  variant?: "primary" | "secondary" | "destructive";
}

export function CyberButton({ 
  children, 
  className, 
  isLoading, 
  variant = "primary",
  disabled,
  ...props 
}: CyberButtonProps) {
  
  const variants = {
    primary: "border-primary text-primary hover:bg-primary hover:text-black shadow-[0_0_15px_rgba(0,255,0,0.3)] hover:shadow-[0_0_25px_rgba(0,255,0,0.6)]",
    secondary: "border-border text-muted-foreground hover:border-primary hover:text-primary",
    destructive: "border-destructive text-destructive hover:bg-destructive hover:text-black shadow-[0_0_15px_rgba(255,0,0,0.3)]"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      disabled={disabled || isLoading}
      className={cn(
        "relative px-8 py-4 font-display font-bold text-lg uppercase tracking-widest transition-all duration-200",
        "bg-black border-2",
        variants[variant],
        "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none disabled:hover:translate-y-0",
        className
      )}
      {...props}
    >
      {/* Decorative corner brackets */}
      <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-current opacity-70" />
      <span className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-current opacity-70" />
      <span className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-current opacity-70" />
      <span className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-current opacity-70" />

      <div className="flex items-center justify-center gap-2">
        {isLoading && <Loader2 className="w-5 h-5 animate-spin" />}
        {children}
      </div>
    </motion.button>
  );
}
