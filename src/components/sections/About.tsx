import { motion } from 'framer-motion';

export function About() {
  return (
    <section id="about" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row gap-16 items-center"
        >
          <div className="md:w-1/3">
            <h2 className="font-display text-4xl md:text-6xl font-bold">
              The <span className="text-muted-foreground">Mind</span><br />
              Behind<br />
              The <span className="text-primary">Machines</span>
            </h2>
          </div>
          
          <div className="md:w-2/3 glass-card p-8 md:p-12 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
            
            <p className="text-xl md:text-2xl leading-relaxed text-muted-foreground">
              I am a young tech explorer deeply passionate about Artificial Intelligence, prompt engineering, generative AI, and automation.
            </p>
            <p className="mt-6 text-lg text-foreground/80 leading-relaxed">
              My journey accelerated when I completed the GENIUS AI "One-Month AI Superstar Course". I don't just use tools; I study how they reshape our world. I'm driven by the infinite possibilities of what we can build when human creativity meets machine intelligence.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
