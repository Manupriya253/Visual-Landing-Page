import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Send } from "lucide-react";

export function Newsletter() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Subscribed Successfully",
      description: "Welcome to the Codefinx insider newsletter.",
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden glass-panel border-primary/20 p-8 md:p-16 text-center"
        >
          {/* Background glows */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/10 via-transparent to-accent/10 z-0" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-32 bg-primary/20 blur-[80px] z-0" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">Subscribe to our newsletter</h2>
            <p className="text-muted-foreground text-lg mb-8">
              Stay ahead of the curve. Get the latest insights on tech trends, enterprise software, and digital transformation delivered straight to your inbox.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input 
                type="email" 
                placeholder="Enter your email address" 
                required
                className="h-14 bg-background/50 border-border focus-visible:ring-primary focus-visible:border-primary text-base rounded-full px-6"
              />
              <Button type="submit" className="h-14 rounded-full px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-[0_0_15px_rgba(248,196,71,0.3)] hover:shadow-[0_0_25px_rgba(248,196,71,0.5)] transition-all">
                Subscribe
                <Send className="ml-2 w-4 h-4" />
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
