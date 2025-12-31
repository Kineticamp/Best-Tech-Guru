import { useEffect, useState } from "react";
import { useRandomAffirmation } from "@/hooks/use-affirmations";
import { CyberButton } from "@/components/CyberButton";
import { GlitchText } from "@/components/GlitchText";
import { AddAffirmationModal } from "@/components/AddAffirmationModal";
import { Terminal, Cpu, ShieldCheck, Wifi } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const { data: affirmation, refetch, isLoading, isError } = useRandomAffirmation();
  const [bootSequence, setBootSequence] = useState(true);

  // Simulate a boot-up sequence on first load
  useEffect(() => {
    const timer = setTimeout(() => setBootSequence(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleBoost = () => {
    refetch();
  };

  if (bootSequence) {
    return <BootScreen />;
  }

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center p-4 overflow-hidden">
      {/* Scanline overlay */}
      <div className="scanline" />
      
      {/* HUD Elements - Top Left */}
      <div className="absolute top-8 left-8 hidden md:block opacity-50">
        <div className="flex flex-col gap-2 font-mono text-xs text-primary/70">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-primary animate-pulse" />
            <span>SYSTEM: ONLINE</span>
          </div>
          <div className="flex items-center gap-2">
            <Wifi className="w-3 h-3" />
            <span>NET: SECURE</span>
          </div>
          <div className="flex items-center gap-2">
            <Cpu className="w-3 h-3" />
            <span>CPU: OPTIMAL</span>
          </div>
        </div>
      </div>

      {/* HUD Elements - Top Right */}
      <div className="absolute top-8 right-8 hidden md:block opacity-50">
        <div className="text-right font-mono text-xs text-primary/70">
          <div>TECH_STACK_VERifier_V2.0</div>
          <div>ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}</div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="w-full max-w-4xl relative z-10 flex flex-col items-center">
        
        {/* Header/Logo */}
        <motion.div 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-16 text-center"
        >
          <div className="inline-flex items-center justify-center p-4 border border-primary/30 bg-primary/5 mb-4 rounded-full">
            <ShieldCheck className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-primary/50 text-sm tracking-[0.5em] font-mono mb-2">EGO_BOOSTER_PROTOCOL</h2>
        </motion.div>

        {/* The Affirmation Display */}
        <div className="w-full min-h-[300px] flex items-center justify-center mb-12 relative px-4">
          {/* Background grid for text area */}
          <div className="absolute inset-0 bg-secondary/30 border border-primary/20 backdrop-blur-sm transform skew-x-[-2deg]" />
          
          {/* Corner markers */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-primary" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary" />

          <div className="relative z-10 text-center p-8 md:p-12 w-full">
            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-primary/50 font-mono animate-pulse"
                >
                  DECRYPTING DATA STREAM...
                </motion.div>
              ) : isError || !affirmation ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <p className="text-destructive font-mono mb-4">ERROR: NO DATA FOUND IN SECTOR 7</p>
                  <p className="text-sm text-muted-foreground">Please inject new data manually.</p>
                </motion.div>
              ) : (
                <div className="space-y-4">
                  <div className="text-xs font-mono text-primary/40 uppercase tracking-widest mb-6">
                    &lt; TRUTH_PACKET_RECEIVED /&gt;
                  </div>
                  <GlitchText 
                    text={affirmation.text} 
                    className="text-3xl md:text-5xl lg:text-6xl font-display font-bold text-white text-glow leading-tight"
                  />
                  <div className="text-xs font-mono text-primary/40 uppercase tracking-widest mt-6 text-right">
                    ID: #{affirmation.id.toString().padStart(4, '0')}
                  </div>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Controls */}
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col items-center gap-8"
        >
          <CyberButton 
            onClick={handleBoost} 
            isLoading={isLoading}
            className="w-64"
          >
            BOOST EGO
          </CyberButton>
          
          <AddAffirmationModal />
        </motion.div>
      </main>

      {/* Footer / Credits */}
      <footer className="absolute bottom-4 text-center w-full text-[10px] text-primary/20 font-mono">
        <p>TERMINAL SESSION ACTIVE • UNAUTHORIZED ACCESS FORBIDDEN</p>
      </footer>
    </div>
  );
}

// Initial Loading Screen Component
function BootScreen() {
  const [lines, setLines] = useState<string[]>([]);
  
  const bootText = [
    "INITIALIZING KERNEL...",
    "LOADING MEMORY MODULES...",
    "MOUNTING VIRTUAL FILESYSTEM...",
    "CHECKING BIOMETRICS...",
    "IDENTITY CONFIRMED: ELITE DEVELOPER",
    "ESTABLISHING SECURE CONNECTION...",
    "ACCESS GRANTED."
  ];

  useEffect(() => {
    let delay = 0;
    bootText.forEach((text, i) => {
      setTimeout(() => {
        setLines(prev => [...prev, text]);
      }, delay);
      delay += Math.random() * 300 + 100;
    });
  }, []);

  return (
    <div className="h-screen w-full bg-black flex items-start justify-start p-8 font-mono text-primary text-sm crt-flicker overflow-hidden">
      <div className="space-y-1">
        {lines.map((line, i) => (
          <div key={i} className="flex">
            <span className="mr-2 opacity-50">[{new Date().toLocaleTimeString()}]</span>
            <span>{line}</span>
          </div>
        ))}
        <div className="w-3 h-5 bg-primary animate-pulse mt-2" />
      </div>
      <div className="scanline" />
    </div>
  );
}
