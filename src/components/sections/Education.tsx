import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const TIMELINE_DATA = [
  {
    date: 'Present',
    title: 'Currently a Student',
    description: 'Pursuing academic studies while actively exploring the frontiers of artificial intelligence and technology.',
    side: 'left'
  },
  {
    date: 'March 2026',
    title: 'GENIUS AI Superstar Course',
    description: 'Completed intensive one-month training in prompt engineering, generative AI, and real-world AI applications.',
    side: 'right'
  }
];

export function Education() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="education" className="py-32 relative z-10" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold inline-block relative">
            Journey & Education
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
          </h2>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Progress Line */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -translate-x-1/2" />
          <motion.div 
            className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-0.5 bg-primary -translate-x-1/2 origin-top"
            style={{ scaleY: lineHeight }}
          />

          <div className="flex flex-col gap-12 md:gap-24 relative">
            {TIMELINE_DATA.map((item, index) => (
              <div key={index} className={`flex flex-col md:flex-row items-center justify-between w-full ${item.side === 'left' ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Empty space for alternative side on desktop */}
                <div className="hidden md:block md:w-[45%]" />

                {/* Connector Dot */}
                <div className="absolute left-[20px] md:left-1/2 w-4 h-4 rounded-full bg-background border-2 border-primary -translate-x-1/2 shadow-[0_0_10px_rgba(255,204,0,0.5)] z-10" />

                {/* Content Card */}
                <motion.div 
                  initial={{ opacity: 0, x: item.side === 'left' ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                  className="w-full pl-[50px] md:pl-0 md:w-[45%]"
                >
                  <div className="glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden group hover-trigger">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <span className="text-primary font-mono text-sm tracking-widest uppercase mb-2 block">{item.date}</span>
                    <h3 className="text-2xl font-display font-bold mb-3">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
                
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
