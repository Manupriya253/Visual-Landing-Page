import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { AlertCircle, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[100dvh] w-full flex items-center justify-center bg-background text-foreground relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-panel p-12 rounded-3xl max-w-md w-full mx-4 text-center relative z-10 border-primary/20"
      >
        <div className="w-20 h-20 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(255,0,0,0.2)]">
          <AlertCircle className="w-10 h-10" />
        </div>
        
        <h1 className="text-6xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">404</h1>
        <h2 className="text-2xl font-bold mb-4 text-white">System Not Found</h2>
        
        <p className="text-muted-foreground mb-8">
          The digital reality you are looking for has either been moved, deleted, or never existed in this dimension.
        </p>
        
        <Link href="/">
          <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_rgba(248,196,71,0.3)] h-12 rounded-full">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Return to Base
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
